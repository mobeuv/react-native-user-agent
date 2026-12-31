import * as React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { getUserAgent } from '@mobeuv/react-native-user-agent';

export default function App() {
  const [result, setResult] = React.useState<string | undefined>();
  const [error, setError] = React.useState<string | undefined>();

  React.useEffect(() => {
    getUserAgent()
      .then(setResult)
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : String(e));
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text>User-Agent: {result ?? '…'}</Text>
      {error != null && <Text>Error: {error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
});
