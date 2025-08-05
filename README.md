# AnimeScripts - Criador de Animações Anime.js

Um painel interativo para criação de animações com Anime.js, inspirado no Animista.net, com design moderno dark theme e todas as funcionalidades necessárias para criar animações profissionais.

## 🚀 Características Principais

### ✨ Interface Moderna
- Design dark theme elegante com paleta em tons de cinza
- Elementos de destaque em azul neon (#00d4ff) e verde limão (#39ff14)
- Layout responsivo otimizado para desktop e tablets
- Tipografia limpa sem serifa (Inter + Fira Code)

### 🎛️ Controles Completos
- **Transformações**: Translate (X,Y,Z), Scale (X,Y), Rotate (X,Y,Z), Skew (X,Y)
- **Propriedades Visuais**: Opacidade, cores (background, text, border)
- **Timing**: Duration, Delay, End Delay, Repeat, Direction
- **Easing**: 24+ opções de easing do Anime.js
- **Stagger**: Animações sequenciais com configuração avançada

### 🎬 Preview em Tempo Real
- Área de visualização interativa
- Elementos configuráveis: Box, Circle, Text
- Controles de reprodução: Play, Pause, Reset, Fullscreen

### 💻 Geração de Código
- Código Anime.js válido e otimizado
- Remoção automática de propriedades desnecessárias
- Botão de cópia com feedback visual
- Syntax highlighting

### 📚 Sistema de Presets
- 20+ presets predefinidos (fadeIn, slideIn, bounceIn, pulse, etc.)
- Salvamento local de presets personalizados
- Exportar/importar presets em JSON
- Carregamento rápido de configurações

## 🛠️ Tecnologias Utilizadas

- **Anime.js 3.2.1** - Motor de animação
- **jQuery 3.7.1** - Manipulação de DOM e eventos
- **HTML5 & CSS3** - Estrutura e estilo moderno
- **localStorage** - Persistência de presets
- **Font Awesome 6.4.0** - Ícones
- **Google Fonts** - Tipografia (Inter + Fira Code)

## 📁 Estrutura do Projeto

```
anime-scripts/
├── index.html          # Arquivo principal
├── style.css           # Estilos CSS
├── script.js           # Lógica JavaScript
├── assets/             # Recursos
│   ├── icons/          # Ícones personalizados
│   └── fonts/          # Fontes locais
└── presets/            # Presets padrão
    └── default-presets.json
```

## 🚀 Como Usar

### 1. Instalação
1. Extraia o arquivo ZIP
2. Abra `index.html` em um navegador moderno
3. Comece a criar animações!

### 2. Criando Animações
1. **Configure os controles** na sidebar esquerda
2. **Visualize em tempo real** na área de preview
3. **Copie o código gerado** para usar em seus projetos
4. **Salve presets** para reutilizar configurações

### 3. Controles Principais
- **Sliders**: Ajuste valores arrastando
- **Inputs numéricos**: Digite valores precisos
- **Color pickers**: Escolha cores visualmente
- **Dropdowns**: Selecione opções predefinidas

### 4. Atalhos de Teclado
- `Ctrl/Cmd + Enter`: Executar animação
- `Ctrl/Cmd + R`: Resetar todos os controles
- `Esc`: Fechar modais/sidebar

## 🎨 Presets Disponíveis

### Entrada
- fadeIn, slideInLeft, slideInRight, slideInUp, slideInDown
- bounceIn, zoomIn, flipInX, flipInY, lightSpeedIn, rollIn

### Saída
- fadeOut, bounceOut, zoomOut, lightSpeedOut, rollOut

### Atenção
- pulse, shake, tada, wobble, swing, jackInTheBox

## 💡 Dicas de Uso

### Para Desenvolvedores
- O código gerado é compatível com Anime.js v3+
- Copie e cole diretamente em seus projetos
- Personalize os seletores conforme necessário

### Para Designers
- Use presets como ponto de partida
- Combine múltiplas propriedades para efeitos únicos
- Salve suas criações como presets personalizados

### Para Animadores
- Experimente diferentes easings para personalidade
- Use stagger para animações em sequência
- Combine transformações para efeitos complexos

## 🔧 Personalização

### Adicionando Novos Presets
1. Configure a animação desejada
2. Clique em "Salvar Preset"
3. Digite um nome e confirme
4. Use "Exportar" para backup

### Modificando Cores
Edite as variáveis CSS em `style.css`:
```css
:root {
    --accent-blue: #00d4ff;
    --accent-green: #39ff14;
    /* ... outras cores */
}
```

## 📱 Compatibilidade

- **Navegadores**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- **Dispositivos**: Desktop, Tablet (responsivo)
- **Resolução**: Otimizado para 1024px+ (funciona em menores)

## 🤝 Suporte

Para dúvidas ou sugestões sobre o AnimeScripts:
1. Verifique a documentação do Anime.js
2. Teste diferentes combinações de propriedades
3. Use os presets como referência

## 📄 Licença

Este projeto utiliza bibliotecas open source:
- Anime.js (MIT License)
- jQuery (MIT License)
- Font Awesome (Free License)

---

**AnimeScripts** - Criando animações profissionais com facilidade! 🎬✨

