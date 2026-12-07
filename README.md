# Meu portfólio

Site onde apresento trabalhos para clientes e projetos de desenvolvimento web, com imagens, tecnologias e uma explicação da minha participação em cada um.

[Acessar o portfólio](https://portfolio-gabriel-suliano.vercel.app/)

Entre os trabalhos estão DropBy Viagens e Turismo, JConde 3D, Plantel Listas e Rame Seishin Jutsu. A página também reúne aplicações próprias, projetos acadêmicos e links para código público.

## Executar e publicar

O site usa HTML, CSS e JavaScript, sem framework. Para ver localmente, sirva a pasta do projeto com um servidor estático. Com Python:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Abra `http://127.0.0.1:8000`.

```bash
npm run check
npm run build
```

O build copia os arquivos para `dist/`, usada na publicação pela Vercel.

## Atualizar os projetos

Os textos, imagens e links dos estudos de caso ficam no catálogo de `script.js`. As capturas estão em `assets/`; apresentação e contato ficam em `index.html`. O total da galeria é calculado a partir do catálogo.
