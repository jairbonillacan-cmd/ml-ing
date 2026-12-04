// Renderizador de Markdown seguro para `resumen` y `practica.enunciado`.
// Aplica el subconjunto permitido en docs/guia-contenido.md (§4 y §6):
// párrafos, negrita, cursiva, código en línea, bloques de código con resaltado
// y botón de copiar (Astryx CodeBlock), listas y subencabezados h3/h4.
// Sin HTML crudo, sin dangerouslySetInnerHTML, sin imágenes ni enlaces sueltos.
import {Children, isValidElement, type ReactNode} from 'react';
import Markdown, {type Components} from 'react-markdown';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Layout';
import {List, ListItem} from '@astryxdesign/core/List';
import {Code} from '@astryxdesign/core/Code';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {Divider} from '@astryxdesign/core/Divider';

const ELEMENTOS_PERMITIDOS = [
  'p',
  'h3',
  'h4',
  'strong',
  'em',
  'code',
  'pre',
  'ul',
  'ol',
  'li',
  'blockquote',
  'hr',
];

function extraerTextoPlano(nodo: ReactNode): string {
  if (typeof nodo === 'string' || typeof nodo === 'number') {
    return String(nodo);
  }
  if (Array.isArray(nodo)) {
    return nodo.map(extraerTextoPlano).join('');
  }
  if (isValidElement<{children?: ReactNode}>(nodo)) {
    return extraerTextoPlano(nodo.props.children);
  }
  return '';
}

function filtrarEspaciosEnLista(children: ReactNode): ReactNode[] {
  return Children.toArray(children).filter(
    (hijo) => !(typeof hijo === 'string' && hijo.trim() === ''),
  );
}

const componentesMarkdown: Components = {
  p({children}) {
    return (
      <Text as="p" textWrap="pretty">
        {children}
      </Text>
    );
  },
  h3({children}) {
    return <Heading level={3}>{children}</Heading>;
  },
  h4({children}) {
    return <Heading level={4}>{children}</Heading>;
  },
  strong({children}) {
    return <strong>{children}</strong>;
  },
  em({children}) {
    return <em>{children}</em>;
  },
  code({children}) {
    return <Code size="inherit">{children}</Code>;
  },
  pre({children}) {
    let codigo = extraerTextoPlano(children);
    let lenguaje = '';

    const primero = Children.toArray(children).find((hijo) => isValidElement(hijo));
    if (isValidElement<{className?: string; children?: ReactNode}>(primero)) {
      const coincidencia = /language-([a-zA-Z0-9_+-]+)/.exec(primero.props.className ?? '');
      if (coincidencia) {
        lenguaje = coincidencia[1];
      }
      codigo = extraerTextoPlano(primero.props.children);
    }

    // Remark añade un salto de línea final en bloques vallados.
    const codigoLimpio = codigo.replace(/\n$/, '');

    return (
      <CodeBlock
        code={codigoLimpio}
        language={lenguaje || 'plaintext'}
        hasLanguageLabel={Boolean(lenguaje)}
        hasCopyButton
        width="100%"
      />
    );
  },
  ul({children}) {
    return (
      <List listStyle="disc" density="compact">
        {filtrarEspaciosEnLista(children)}
      </List>
    );
  },
  ol({children}) {
    return (
      <List listStyle="decimal" density="compact">
        {filtrarEspaciosEnLista(children)}
      </List>
    );
  },
  li({node, children}) {
    const tieneBloque =
      node?.children?.some(
        (hijo) =>
          hijo.type === 'element' &&
          (hijo.tagName === 'p' || hijo.tagName === 'ul' || hijo.tagName === 'ol'),
      ) ?? false;

    return (
      <ListItem
        align="first-line"
        label={
          tieneBloque ? (
            <VStack gap={1}>{children}</VStack>
          ) : (
            <Text textWrap="pretty">{children}</Text>
          )
        }
      />
    );
  },
  blockquote({children}) {
    return <VStack gap={2}>{children}</VStack>;
  },
  hr() {
    return <Divider />;
  },
};

export function MarkdownContenido({contenido}: {contenido: string}) {
  return (
    <VStack gap={3}>
      <Markdown
        allowedElements={ELEMENTOS_PERMITIDOS}
        unwrapDisallowed
        components={componentesMarkdown}
      >
        {contenido}
      </Markdown>
    </VStack>
  );
}
