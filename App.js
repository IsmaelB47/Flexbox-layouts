import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';

// Box component
function Box({ label }) {
  return (
    <View style={styles.box}>
      <Text style={styles.boxText}>{label}</Text>
    </View>
  );
}

// Column component
function Column({ children }) {
  return <View style={styles.column}>{children}</View>;
}

// Row component
function Row({ children }) {
  return <View style={styles.row}>{children}</View>;
}

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* Row 1 */}
        <Row>
          <Column>
            <Box label="1" />
            <Box label="2" />
          </Column>

          <Column>
            <Box label="3" />
            <Box label="4" />
          </Column>
        </Row>

        {/* Row 2 */}
        <Row>
          <Column>
            <Box label="5" />
            <Box label="6" />
          </Column>

          <Column>
            <Box label="7" />
            <Box label="8" />
          </Column>
        </Row>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: '#f5f5f5',
  },

  container: {
    flex: 1,
    justifyContent: 'space-evenly',
    padding: 10,
  },

  row: {
    flex: 1,
    flexDirection: 'row',
    gap: 10,
  },

  column: {
    flex: 1,
    justifyContent: 'space-evenly',
    gap: 10,
  },

  box: {
    flex: 1,
    backgroundColor: '#4a90e2',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },

  boxText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
});