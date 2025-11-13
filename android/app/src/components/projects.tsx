import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';

const projectsData = [
  {
    title: 'Hospital Website',
    description:
      'A comprehensive website for managing hospital operations and patient records.',
    link: 'https://github.com/EVAH-MSO/HOSPITAL-WEBSITE.git',
  },
  {
    title: 'Hotel Website',
    description: 'A modern website for hotel bookings and management.',
    link: 'https://github.com/EVAH-MSO/HOTEL-WEBSITE.git',
  },
  {
    title: 'Age Calculator',
    description: 'A simple tool to calculate age based on the date of birth.',
    link: 'https://github.com/EVAH-MSO/AGE-CALCULATION-APP.git',
  },
  {
    title: 'React Project',
    description:
      'A project built using React to demonstrate component-based architecture and state management.',
    link: 'https://github.com/EVAH-MSO/REACT-PORTFOLIO.git',
  },
];

const Projects = () => {
  const openLink = url => {
    Linking.openURL(url).catch(err =>
      console.error('Failed to open URL:', err),
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>My Projects</Text>
      <View style={styles.grid}>
        {projectsData.map((project, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.title}>{project.title}</Text>
            <Text style={styles.description}>{project.description}</Text>
            <TouchableOpacity onPress={() => openLink(project.link)}>
              <Text style={styles.link}>View on GitHub</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // cyan-950
    padding: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#fff',
    width: '48%', // two cards per row
    marginBottom: 16,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8,
  },
  link: {
    fontSize: 14,
    color: '#3b82f6', // blue-500
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
});

export default Projects;
