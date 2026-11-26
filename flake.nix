{
  description = "habit-tracker-expo — React Native / Expo dev environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];

      # `import nixpkgs` em vez de `legacyPackages`: o Aseprite é marcado como
      # unfree no nixpkgs (a licença dele é uma EULA paga desde a 1.x), e sem
      # este `config` o devShell se recusa a avaliar.
      #
      # Isso vale SÓ para este projeto — não altera a config do seu sistema.
      # Para um shell inteiramente livre, troque `aseprite` por `libresprite`
      # na lista de `arte` e remova o `config`.
      pkgsPara = system: import nixpkgs {
        inherit system;
        config = {
          allowUnfree = true;
          # O SDK do Android exige aceitar a licença da Google explicitamente.
          android_sdk.accept_license = true;
        };
      };

      forEachSystem = f: nixpkgs.lib.genAttrs systems (system: f (pkgsPara system));
    in
    {
      devShells = forEachSystem (pkgs:
        let
          /*
            SDK do Android para `expo run:android` (development build).

            As versões vêm do catálogo do React Native 0.88
            (node_modules/react-native/gradle/libs.versions.toml), COM UMA
            exceção: ele pede `compileSdk 37`, e a plataforma 37 não existe no
            nixpkgs — nem no unstable, nem no master. É SDK novo demais.
            Por isso compilamos contra a 36 e forçamos o override em
            android/gradle.properties.

            Nada aqui é baixado pelo Gradle: o `aapt2` e o NDK são binários
            nativos que, vindos da Maven, não rodam no NixOS por falta do
            loader dinâmico. Os do nixpkgs já vêm com patchelf aplicado.
          */
          android = pkgs.androidenv.composeAndroidPackages {
            platformVersions = [ "36" "35" ];
            # Módulos diferentes pedem versões diferentes de build-tools; a
            # composição precisa cobrir todas, senão o Gradle tenta instalar
            # dentro da /nix/store, que é somente leitura.
            buildToolsVersions = [ "37.0.0" "36.0.0" "35.0.0" ];
            includeNDK = true;
            ndkVersions = [ "27.1.12297006" ];
            cmakeVersions = [ "3.22.1" ];
            includeEmulator = false;
            includeSystemImages = false;
          };

          /*
            A plataforma 37, que o RN 0.88 exige, não existe em nenhum nixpkgs
            — o Android passou a versionar API com minor, e o pacote publicado
            é `platforms;android-37.0`. Felizmente ele é só JAR e XML: nenhum
            binário nativo para corrigir com patchelf, então dá para baixar
            direto da Google sem abrir mão da reprodutibilidade (o hash está
            fixado abaixo).
          */
          platform37 = pkgs.fetchurl {
            url = "https://dl.google.com/android/repository/platform-37.0_r02.zip";
            hash = "sha256-hAsj6Cf5bmSupMiaEZSqw9xfa6037bIxxceV2JAzDo0=";
          };

          /*
            SDK final: tudo do nixpkgs por symlink (não copiar — o NDK sozinho
            tem alguns GB) e só `platforms/` como diretório de verdade, para
            caber a 37.0 ao lado das que vieram do nix.
          */
          androidSdkDir = pkgs.runCommand "android-sdk-com-37" {
            nativeBuildInputs = [ pkgs.unzip ];
          } ''
            base=${android.androidsdk}/libexec/android-sdk
            mkdir -p $out/platforms

            for item in "$base"/*; do
              nome=$(basename "$item")
              [ "$nome" = platforms ] && continue
              ln -s "$item" "$out/$nome"
            done

            for plataforma in "$base"/platforms/*; do
              ln -s "$plataforma" "$out/platforms/$(basename "$plataforma")"
            done

            unzip -q ${platform37} -d $out/platforms
            chmod -R u+w $out/platforms/android-37.0

            # O AGP procura `android-37` quando compileSdk = 37; o pacote da
            # Google se chama `android-37.0`.
            ln -s android-37.0 $out/platforms/android-37

            # O zip da Google traz só `source.properties`; quem escreve o
            # `package.xml` é o `sdkmanager`, na instalação. Sem esse arquivo o
            # AGP considera a plataforma ausente e aborta com
            # "Failed to install the following SDK components".
            #
            # Os valores abaixo são os que a própria Google publica para
            # `platforms;android-37.0` no repository2-3.xml.
            cat > $out/platforms/android-37.0/package.xml <<'XML'
            <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
            <ns2:repository
              xmlns:ns2="http://schemas.android.com/repository/android/common/02"
              xmlns:ns11="http://schemas.android.com/sdk/android/repo/repository2/03"
              xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
              <license id="android-sdk-license" type="text">Android SDK License</license>
              <localPackage path="platforms;android-37.0" obsolete="false">
                <type-details xsi:type="ns11:platformDetailsType">
                  <api-level>37.0</api-level>
                  <codename/>
                  <extension-level>22</extension-level>
                  <base-extension>true</base-extension>
                  <layoutlib api="15"/>
                </type-details>
                <revision><major>2</major></revision>
                <display-name>Android SDK Platform 37.0</display-name>
                <uses-license ref="android-sdk-license"/>
              </localPackage>
            </ns2:repository>
            XML
            sed -i 's/^            //' $out/platforms/android-37.0/package.xml
          '';

          androidSdk = "${androidSdkDir}";

          desenvolvimento = with pkgs; [
            # Runtime / gerenciador de pacotes
            nodejs_22

            # Tooling de TypeScript (editor + checagem via `tsc --noEmit`)
            typescript
            typescript-language-server

            # Metro bundler usa watchman quando disponível
            watchman

            # CLI da Expo para builds/updates na nuvem
            eas-cli

            # Android: `adb` para rodar em dispositivo/emulador
            android-tools
            jdk17

            # Build nativo
            android.androidsdk
            gradle
          ];

          arte = with pkgs; [
            # Editor de pixel art. Requer licença comprada — veja `pkgsPara`.
            aseprite

            # Fork livre (GPL-2.0) do Aseprite, caso prefira não usar o unfree.
            libresprite

            # Reescala com nearest-neighbor (`-filter point`), converte formatos
            # e inspeciona os PNGs gerados.
            imagemagick

            # Otimiza PNG sem perder cor nem introduzir reamostragem.
            oxipng
          ];
        in
        {
          default = pkgs.mkShell {
            name = "habit-tracker-expo";
            packages = desenvolvimento ++ arte;

            env = {
              JAVA_HOME = "${pkgs.jdk17}";
              # Evita que a Expo tente baixar binários incompatíveis com a /nix/store
              EXPO_NO_TELEMETRY = "1";

              ANDROID_HOME = androidSdk;
              ANDROID_SDK_ROOT = androidSdk;
              ANDROID_NDK_ROOT = "${androidSdk}/ndk/27.1.12297006";

              /*
                O AGP baixa o próprio `aapt2` da Maven, e esse binário não roda
                no NixOS: é um ELF linkado contra um loader que não existe aqui.
                Este override aponta para o `aapt2` do nixpkgs, já corrigido.
                É A linha que faz build de Android funcionar no NixOS.
              */
              GRADLE_OPTS =
                "-Dorg.gradle.project.android.aapt2FromMavenOverride="
                + "${androidSdk}/build-tools/37.0.0/aapt2";
            };

            shellHook = ''
              # Binários locais do projeto (expo, tsc do node_modules, etc.)
              export PATH="$PWD/node_modules/.bin:$PATH"

              echo "habit-tracker-expo — node $(node --version), npm $(npm --version)"
              if [ ! -d node_modules ]; then
                echo "node_modules ausente: rode 'npm install'"
              fi
            '';
          };

          # Shell enxuto, sem os ~1.5 GB de editores de arte — para CI ou para
          # quando você só quer rodar o app.
          codigo = pkgs.mkShell {
            name = "habit-tracker-expo-codigo";
            packages = desenvolvimento;
            env.EXPO_NO_TELEMETRY = "1";
            shellHook = ''export PATH="$PWD/node_modules/.bin:$PATH"'';
          };
        });

      formatter = forEachSystem (pkgs: pkgs.nixfmt-rfc-style);
    };
}
