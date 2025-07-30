import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>🛒 BestDeal</Text>
          <Text style={styles.subtitle}>最佳交易</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎯 欢迎使用BestDeal</Text>
          <Text style={styles.cardText}>
            智能购物价格对比应用正在开发中...
          </Text>
        </View>

        <View style={styles.features}>
          <Text style={styles.featuresTitle}>🚀 核心功能</Text>
          <View style={styles.featureItem}>
            <Text style={styles.featureText}>🔍 商品搜索</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureText}>💰 价格对比</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureText}>⭐ 多维度评分</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureText}>📈 价格趋势</Text>
          </View>
        </View>

        <View style={styles.status}>
          <Text style={styles.statusText}>
            ✅ React Native + TypeScript 环境运行正常
          </Text>
          <Text style={styles.statusText}>
            📅 开发时间: 2025年1月30日
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
    color: '#7f8c8d',
    lineHeight: 24,
  },
  features: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  featureItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  featureText: {
    fontSize: 16,
    color: '#34495e',
  },
  status: {
    backgroundColor: '#e8f5e8',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#27ae60',
  },
  statusText: {
    fontSize: 14,
    color: '#27ae60',
    marginBottom: 5,
  },
}); 