import { useState } from 'react';
import { Button, Card, H4, Paragraph, Separator, SizableText, XStack, YStack } from 'tamagui';

export function TamaguiDemo(): React.JSX.Element {
  const [count, setCount] = useState(0);

  return (
    <Card mx="$4" mt="$3" p="$4" elevation="$1" borderWidth={1} borderColor="$borderColor">
      <YStack gap="$2">
        <XStack items="center" justify="space-between">
          <H4>Tamagui demo</H4>
          <SizableText size="$2" color="$color10">
            v2 rc · default config
          </SizableText>
        </XStack>

        <Paragraph size="$3" color="$color10">
          Tokens (space, size, radius, color) come from @tamagui/config/v5. Layout uses XStack +
          YStack instead of className.
        </Paragraph>

        <Separator my="$2" />

        <XStack items="center" justify="space-between" gap="$3">
          <SizableText size="$5">Count: {count}</SizableText>
          <XStack gap="$2">
            <Button size="$3" onPress={() => setCount((c) => c - 1)}>
              −
            </Button>
            <Button size="$3" onPress={() => setCount((c) => c + 1)}>
              +
            </Button>
          </XStack>
        </XStack>
      </YStack>
    </Card>
  );
}
