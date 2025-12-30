import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

export default function DashboardScreen() {
  // Mock data - we'll replace this with real data later
  const todayStats = {
    steps: 12500,
    stepsGoal: 15000,
    calories: 1750,
    caloriesGoal: 1900,
    netWellness: 150, // Points earned today
    streakDays: 7,
  };

  const furnitureFund = {
    current: 4500,
    goal: 15000,
  };

  const accounts = {
    dailyAllowance: 28500,
    furnitureFund: 4500,
    stepsRewards: 2100,
    penaltyJar: 350,
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back!</Text>
        <Text style={styles.tagline}>Your health, compounded.</Text>
      </View>

      {/* Net Wellness Score */}
      <Card>
        <View style={styles.wellnessCard}>
          <View>
            <Text style={styles.wellnessLabel}>Net Wellness Score</Text>
            <View style={styles.streakContainer}>
              <Text style={styles.streakText}>🔥 {todayStats.streakDays} day streak</Text>
            </View>
          </View>
          <Text style={styles.wellnessScore}>+R{todayStats.netWellness}</Text>
        </View>
      </Card>

      {/* Today's Progress */}
      <Card>
        <Text style={styles.sectionTitle}>Today's Progress</Text>
        <ProgressBar
          label="Steps"
          current={todayStats.steps}
          goal={todayStats.stepsGoal}
          unit="steps"
          color={Colors.primary}
        />
        <ProgressBar
          label="Calories"
          current={todayStats.calories}
          goal={todayStats.caloriesGoal}
          unit="cal"
          color={Colors.accent}
        />
      </Card>

      {/* Furniture Fund Goal */}
      <Card>
        <Text style={styles.sectionTitle}>Furniture Fund</Text>
        <View style={styles.fundHeader}>
          <Text style={styles.fundAmount}>R{furnitureFund.current.toLocaleString()}</Text>
          <Text style={styles.fundGoal}>of R{furnitureFund.goal.toLocaleString()}</Text>
        </View>
        <View style={styles.progressBarLarge}>
          <View
            style={[
              styles.progressFillLarge,
              { width: `${(furnitureFund.current / furnitureFund.goal) * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.fundRemaining}>
          R{(furnitureFund.goal - furnitureFund.current).toLocaleString()} to go
        </Text>
      </Card>

      {/* Account Balances */}
      <Card>
        <Text style={styles.sectionTitle}>Account Balances</Text>
        <View style={styles.accountGrid}>
          <View style={styles.accountItem}>
            <Text style={styles.accountLabel}>Daily Allowance</Text>
            <Text style={styles.accountValue}>R{accounts.dailyAllowance.toLocaleString()}</Text>
          </View>
          <View style={styles.accountItem}>
            <Text style={styles.accountLabel}>Furniture Fund</Text>
            <Text style={[styles.accountValue, styles.successText]}>
              R{accounts.furnitureFund.toLocaleString()}
            </Text>
          </View>
          <View style={styles.accountItem}>
            <Text style={styles.accountLabel}>Step Rewards</Text>
            <Text style={[styles.accountValue, styles.successText]}>
              R{accounts.stepsRewards.toLocaleString()}
            </Text>
          </View>
          <View style={styles.accountItem}>
            <Text style={styles.accountLabel}>Penalty Jar</Text>
            <Text style={[styles.accountValue, styles.warningText]}>
              R{accounts.penaltyJar.toLocaleString()}
            </Text>
          </View>
        </View>
      </Card>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Log Steps</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.actionButtonSecondary]}>
          <Text style={styles.actionButtonTextSecondary}>Log Calories</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  wellnessCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  wellnessLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  wellnessScore: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.success,
  },
  streakContainer: {
    marginTop: 4,
  },
  streakText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  fundHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  fundAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.primary,
    marginRight: 8,
  },
  fundGoal: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  progressBarLarge: {
    height: 12,
    backgroundColor: Colors.border,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFillLarge: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 6,
  },
  fundRemaining: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  accountGrid: {
    gap: 16,
  },
  accountItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  accountLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  accountValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  successText: {
    color: Colors.success,
  },
  warningText: {
    color: Colors.warning,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionButtonSecondary: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  actionButtonTextSecondary: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
});
