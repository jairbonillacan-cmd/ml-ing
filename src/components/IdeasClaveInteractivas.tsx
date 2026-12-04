// Ideas clave con dos modos interactivos:
// - Lectura: lista limpia para escaneo rápido.
// - Repaso activo: tarjetas una por una para autoevaluar cuáles dominas.
'use client';

import {useState} from 'react';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {List, ListItem} from '@astryxdesign/core/List';
import {Card} from '@astryxdesign/core/Card';
import {Button} from '@astryxdesign/core/Button';
import {ToggleButton} from '@astryxdesign/core/ToggleButton';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {Icon} from '@astryxdesign/core/Icon';
import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {useEstudio} from '@/progress/StudyContext';

export function IdeasClaveInteractivas({
  temaId,
  ideas,
}: {
  temaId: string;
  ideas: string[];
}) {
  const [modo, setModo] = useState<'lectura' | 'repaso'>('lectura');
  const [indice, setIndice] = useState(0);
  const {ideaDominada, alternarIdea} = useEstudio();

  if (ideas.length === 0) return null;

  const indiceSeguro = Math.min(indice, ideas.length - 1);
  const dominadasCount = ideas.filter((_, i) => ideaDominada(temaId, i)).length;
  const actualDominada = ideaDominada(temaId, indiceSeguro);

  return (
    <VStack gap={3}>
      <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
        <TabList
          value={modo}
          onChange={(v) => setModo(v as 'lectura' | 'repaso')}
          size="sm"
          hasDivider
        >
          <Tab value="lectura" label="Lista de lectura" />
          <Tab
            value="repaso"
            label={`Repaso activo (${dominadasCount}/${ideas.length})`}
          />
        </TabList>
      </HStack>

      {modo === 'lectura' ? (
        <List listStyle="disc">
          {ideas.map((idea, i) => {
            const dominada = ideaDominada(temaId, i);
            return (
              <ListItem
                key={i}
                align="first-line"
                label={<Text textWrap="pretty">{idea}</Text>}
                endContent={
                  dominada ? <StatusDot variant="success" label="Idea dominada" /> : undefined
                }
              />
            );
          })}
        </List>
      ) : (
        <Card variant="muted" padding={5} elevation="low">
          <VStack gap={4}>
            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
              <Text type="label" color="secondary" hasTabularNumbers>
                Tarjeta {indiceSeguro + 1} de {ideas.length}
              </Text>
              <Text type="supporting" color="secondary" hasTabularNumbers>
                {dominadasCount} de {ideas.length} dominadas
              </Text>
            </HStack>

            <ProgressBar
              label="Ideas clave dominadas"
              value={dominadasCount}
              max={ideas.length}
              variant={dominadasCount === ideas.length ? 'success' : 'accent'}
            />

            <Text type="large" textWrap="pretty">
              {ideas[indiceSeguro]}
            </Text>

            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
              <HStack gap={2}>
                <Button
                  label="Anterior"
                  variant="secondary"
                  size="sm"
                  icon={<Icon icon="chevronLeft" size="sm" />}
                  isDisabled={indiceSeguro === 0}
                  onClick={() => setIndice((i) => Math.max(0, i - 1))}
                />
                <Button
                  label="Siguiente"
                  variant="secondary"
                  size="sm"
                  endContent={<Icon icon="chevronRight" size="sm" />}
                  isDisabled={indiceSeguro >= ideas.length - 1}
                  onClick={() => setIndice((i) => Math.min(ideas.length - 1, i + 1))}
                />
              </HStack>

              <ToggleButton
                label={actualDominada ? 'Dominada' : 'Marcar como dominada'}
                size="sm"
                icon={<Icon icon="check" size="sm" />}
                isPressed={actualDominada}
                onPressedChange={() => {
                  alternarIdea(temaId, indiceSeguro);
                  if (!actualDominada && indiceSeguro < ideas.length - 1) {
                    setIndice((i) => Math.min(ideas.length - 1, i + 1));
                  }
                }}
              />
            </HStack>
          </VStack>
        </Card>
      )}
    </VStack>
  );
}
