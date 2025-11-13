import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

import htmllogo from '../assets/html.jpg';
import csslogo from '../assets/css.jpg';
import jslogo from '../assets/js.jpg';
import reactlogo from '../assets/assets/react.png'; // use PNG instead of SVG
import typescriptlogo from '../assets/typeScript.jpg';
import nodejslogo from '../assets/nodejs.jpg';
import expresslogo from '../assets/express.jpg';
import mongodblogo from '../assets/mongodb.jpg';
import mysqllogo from '../assets/sql.jpg';
import csharplogo from '../assets/';
const skillsData = [
  {
    logo: htmllogo,
    title: 'HTML',
    description: 'The standard markup language for creating web pages.',
  },
  {
    logo: csslogo,
    title: 'CSS',
    description:
      'Cascading Style Sheets used for describing the presentation of a document written in HTML.',
  },
  {
    logo: jslogo,
    title: 'JavaScript',
    description:
      'A high-level programming language that enables web development.',
  },
  {
    logo: typescriptlogo,
    title: 'TypeScript',
    description:
      'A strongly typed programming language that builds on JavaScript.',
  },
  {
    logo: reactlogo,
    title: 'React',
    description: 'A JavaScript library for building user interfaces.',
  },
  {
    logo: nodejslogo,
    title: 'Node.js',
    description: 'A JavaScript runtime built on V8 engine.',
  },
  {
    logo: expresslogo,
    title: 'Express',
    description: 'A fast, minimalist web framework for Node.js.',
  },
  {
    logo: mongodblogo,
    title: 'MongoDB',
    description: 'A NoSQL database that stores data in JSON-like documents.',
  },
  {
    logo: mysqllogo,
    title: 'MySQL',
    description: 'An open-source relational database management system.',
  },
  {
    logo: csharplogo,
    title: 'C-Sharp',
    description:
      'A modern, object-oriented programming language developed by Microsoft.',
  },
];

const Skills = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>My Skills</Text>
      <View style={styles.grid}>
        {skillsData.map((skill, index) => (
          <View key={index} style={styles.card}>
            <Image source={skill.logo} style={styles.logo} />
            <Text style={styles.title}>{skill.title}</Text>
            <Text style={styles.description}>{skill.description}</Text>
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
  logo: {
    width: 60,
    height: 60,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
  },
});

export default Skills;
