import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { TEMPTATION_PRESETS } from '../constants/Temptations';

export default function DashboardScreen() {
  // Mock data - represents real usage
  const todayStats = {
    temptationsAvoided: 3,
    moneySaved: 275,
    caloriesSaved: 1350,
    steps: 14500,
    stepsGoal: 15000,
  };

  const monthlyStats = {
    totalSaved: 4680,
    temptationsAvoided: 42,
    streakDays: 12,
  };

  const savingsGoal = {
    name: 'Furniture Fund',
    current: 4680,
    target: 15000,
  };

  const getIconForTemptation = (type: string): any => {
    const icons: Record<string, any> = {
      COFFEE: 'cafe',
      TAKEOUT: 'fast-food',
      FAST_FOOD: 'pizza',
      SNACK: 'nutrition',
      DESSERT: 'ice-cream',
      ALCOHOL: 'beer',
    };
    return icons[type] || 'help-circle';
  };

  const handleTemptationAvoid = (preset: typeof TEMPTATION_PRESETS[0]) => {
    console.log(`Avoided ${preset.name}: Saved R${preset.defaultAmount}`);
    // TODO: Add to database
  };

  const progressPercentage = Math.round((savingsGoal.current / savingsGoal.target) * 100);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>NetWell</Text>
          <Text style={styles.tagline}>Your health, compounded</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-circle-outline" size={32} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {/* Hero Card - Today's Impact */}
      <Card style={styles.heroCard}>
        <View style={styles.heroContent}>
          <View style={styles.heroLeft}>
            <Text style={styles.heroLabel}>Today's Savings</Text>
            <Text style={styles.heroValue}>R{todayStats.moneySaved}</Text>
            <Text style={styles.heroSubtext}>
              {todayStats.caloriesSaved.toLocaleString()} cal avoided
            </Text>
          </View>
          <View style={styles.heroRight}>
            <View style={styles.streakCircle}>
              <MaterialCommunityIcons name="fire" size={24} color={Colors.warning} />
              <Text style={styles.streakNumber}>{monthlyStats.streakDays}</Text>
              <Text style={styles.streakLabel}>days</Text>
            </View>
          </View>
        </View>
      </Card>

      {/* Monthly Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="checkmark-circle" size={24} color={Colors.primary} />
          <Text style={styles.statCardValue}>{monthlyStats.temptationsAvoided}</Text>
          <Text style={styles.statCardLabel}>Temptations</Text>
          <Text style={styles.statCardLabel}>Resisted</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="trending-up" size={24} color={Colors.success} />
          <Text style={styles.statCardValue}>R{monthlyStats.totalSaved.toLocaleString()}</Text>
          <Text style={styles.statCardLabel}>Monthly</Text>
          <Text style={styles.statCardLabel}>Savings</Text>
        </View>
      </View>

      {/* Savings Goal */}
      <Card>
        <View style={styles.goalHeader}>
          <View>
            <Text style={styles.goalTitle}>{savingsGoal.name}</Text>
            <Text style={styles.goalSubtitle}>{progressPercentage}% complete</Text>
          </View>
          <View style={styles.goalAmountContainer}>
            <Text style={styles.goalAmount}>R{savingsGoal.current.toLocaleString()}</Text>
          </View>
        </View>
        <View style={styles.progressBarLarge}>
          <View
            style={[
              styles.progressFillLarge,
              { width: `${progressPercentage}%` },
            ]}
          />
        </View>
        <View style={styles.goalFooter}>
          <Text style={styles.goalRemaining}>
            R{(savingsGoal.target - savingsGoal.current).toLocaleString()} remaining
          </Text>
          <Text style={styles.goalTarget}>Goal: R{savingsGoal.target.toLocaleString()}</Text>
        </View>
      </Card>

      {/* Health Progress */}
      <Card>
        <View style={styles.healthHeader}>
          <MaterialCommunityIcons name="walk" size={24} color={Colors.primary} />
          <Text style={styles.sectionTitle}>Daily Steps</Text>
        </View>
        <ProgressBar
          label="Progress"
          current={todayStats.steps}
          goal={todayStats.stepsGoal}
          unit="steps"
          color={Colors.primary}
        />
        {todayStats.steps >= todayStats.stepsGoal ? (
          <View style={styles.bonusBanner}>
            <Ionicons name="trophy" size={16} color={Colors.success} />
            <Text style={styles.bonusText}>Goal reached! +R50 bonus earned</Text>
          </View>
        ) : (
          <Text style={styles.stepsRemaining}>
            {(todayStats.stepsGoal - todayStats.steps).toLocaleString()} steps to earn R50 bonus
          </Text>
        )}
      </Card>

      {/* Quick Actions */}
      <View style={styles.actionsSection}>
        <Text style={styles.actionsTitle}>Log Temptation Avoided</Text>
        <View style={styles.temptationGrid}>
          {TEMPTATION_PRESETS.slice(0, 6).map((preset) => (
            <TouchableOpacity
              key={preset.type}
              style={styles.temptationButton}
              onPress={() => handleTemptationAvoid(preset)}
              activeOpacity={0.7}
            >
              <View style={styles.iconCircle}>
                <Ionicons
                  name={getIconForTemptation(preset.type)}
                  size={24}
                  color={Colors.primary}
                />
              </View>
              <Text style={styles.temptationName} numberOfLines={1}>
                {preset.name}
              </Text>
              <Text style={styles.temptationAmount}>R{preset.defaultAmount}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Custom Action */}
      <TouchableOpacity style={styles.customButton} activeOpacity={0.8}>
        <Ionicons name="add-circle-outline" size={24} color="#FFFFFF" />
        <Text style={styles.customButtonText}>Custom Temptation</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  profileButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCard: {
    backgroundColor: Colors.primary,
    marginBottom: 20,
  },
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroLeft: {
    flex: 1,
  },
  heroLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 8,
    fontWeight: '500',
  },
  heroValue: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -1,
    marginBottom: 4,
  },
  heroSubtext: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  heroRight: {
    marginLeft: 20,
  },
  streakCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  streakNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 4,
  },
  streakLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statCardValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 12,
    marginBottom: 4,
  },
  statCardLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.text,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  goalTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  goalSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  goalAmountContainer: {
    alignItems: 'flex-end',
  },
  goalAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  progressBarLarge: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFillLarge: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  goalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  goalRemaining: {
    fontSize: 13,
    color: Colors.text,
    fontWeight: '500',
  },
  goalTarget: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  healthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  bonusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.success + '15',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    gap: 8,
  },
  bonusText: {
    fontSize: 14,
    color: Colors.success,
    fontWeight: '600',
  },
  stepsRemaining: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 12,
  },
  actionsSection: {
    marginTop: 8,
  },
  actionsTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 16,
  },
  temptationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  temptationButton: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  temptationName: {
    fontSize: 12,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  temptationAmount: {
    fontSize: 14,
    color: Colors.success,
    fontWeight: '700',
  },
  customButton: {
    flexDirection: 'row',
    backgroundColor: Colors.accent,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  customButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
