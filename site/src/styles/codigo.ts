// Tema de código do site (formato do VS Code), nas cores da marca sobre Vinho.
const cor = (scope: string[], foreground: string, fontStyle?: string) => ({
  scope,
  settings: { foreground, ...(fontStyle ? { fontStyle } : {}) },
});

export const temaDeCodigo = {
  name: 'bridger',
  type: 'dark' as const,
  colors: {
    'editor.background': '#3B0A2A',
    'editor.foreground': '#FBEAF3',
    'editor.selectionBackground': '#7A3A5E',
    'editorLineNumber.foreground': '#B99AAB',
    'terminal.background': '#3B0A2A',
    'terminal.foreground': '#FBEAF3',
  },
  tokenColors: [
    cor(['comment', 'punctuation.definition.comment'], '#C39DB2', 'italic'),
    cor(['string', 'string.quoted', 'markup.inline.raw'], '#FFD23F'),
    cor(['keyword', 'storage', 'storage.type', 'keyword.operator.new'], '#FFB8D9'),
    cor(['entity.name.function', 'support.function', 'meta.function-call'], '#8FD3FF'),
    cor(['constant', 'constant.numeric', 'constant.language', 'variable.language'], '#FF9B75'),
    cor(['entity.name.type', 'support.type', 'support.class', 'entity.name.class'], '#C9EAFF'),
    cor(['entity.name.tag', 'support.type.property-name', 'variable.parameter'], '#FF9B75'),
    cor(['punctuation', 'keyword.operator', 'meta.brace'], '#E6CFDB'),
  ],
};

/** Moldura e marcações do Expressive Code. */
export const estiloDeCodigo = {
  borderColor: 'transparent',
  borderRadius: '1rem',
  frames: {
    shadowColor: 'transparent',
    editorTabBarBackground: '#57213F',
    editorActiveTabBackground: '#3B0A2A',
    editorActiveTabIndicatorTopColor: '#FF5A1F',
    editorTabBarBorderBottomColor: 'transparent',
    terminalTitlebarBackground: '#57213F',
    terminalTitlebarBorderBottomColor: 'transparent',
  },
  textMarkers: {
    markBackground: '#FF5A1F40',
    markBorderColor: '#FF9B75',
  },
};
