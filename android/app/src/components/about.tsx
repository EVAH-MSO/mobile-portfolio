import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const About = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>About Me.</Text>

      <Text style={styles.paragraph}>
        I am a second year student pursuing Bachelor of Science in Software
        Engineering, passionate about technology and Full Stack Web Development.
      </Text>

      <Text style={styles.paragraph}>
        Currently, I am diving into different technologies and a proud member of
        Computer Society of Kirinyaga. Outside coding I enjoy listening to
        music, travelling and participating in Community Development.
      </Text>

      <View style={styles.skillsContainer}>
        <Text style={[styles.skill, { backgroundColor: '#3b82f6' }]}>HTML</Text>
        <Text style={[styles.skill, { backgroundColor: '#10b981' }]}>CSS</Text>
        <Text style={[styles.skill, { backgroundColor: '#facc15' }]}>
          Node.js
        </Text>
        <Text style={[styles.skill, { backgroundColor: '#8b5cf6' }]}>
          React
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0f172a', // cyan-950
    padding: 20,
    borderRadius: 10,
    marginVertical: 10,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000', // text-black on white bg
    backgroundColor: '#fff',
    paddingVertical: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  paragraph: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
    lineHeight: 22,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10, // Not officially supported; we'll use margin
  },
  skill: {
    color: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
    fontSize: 14,
  },
});

export default About;
