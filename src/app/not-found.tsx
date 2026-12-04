// Página 404.
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Button} from '@astryxdesign/core/Button';

export default function NoEncontrado() {
  return (
    <Section variant="transparent" padding={6} maxWidth={960}>
      <VStack gap={3}>
        <Heading level={1}>Página no encontrada</Heading>
        <Text>
          El contenido que buscas no existe o cambió de lugar. Vuelve al inicio para ver las rutas
          de aprendizaje.
        </Text>
        <Button label="Ir al inicio" variant="primary" href="/" />
      </VStack>
    </Section>
  );
}
