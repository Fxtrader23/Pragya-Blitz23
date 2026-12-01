
import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

const C = {
  bg: '#080F1D',
  card: '#111E31',
  card2: '#16263C',
  cyan: '#35D8F2',
  white: '#F5F8FF',
  muted: '#91A3BA',
  green: '#4BE0A1',
  orange: '#FFB85C',
  border: '#23364E',
};

const subjects = [
  { name: 'Physics', sub: 'Mechanics & more', icon: '⚛️', color: '#35D8F2' },
  { name: 'Chemistry', sub: 'Organic & inorganic', icon: '🧪', color: '#A78BFA' },
  { name: 'Mathematics', sub: 'Algebra & calculus', icon: '📐', color: '#FFB85C' },
  { name: 'Biology', sub: 'Botany & zoology', icon: '🧬', color: '#4BE0A1' },
];

const navItems = [
  { label: 'Home', icon: '⌂' },
  { label: 'Learn', icon: '▤' },
  { label: 'Practice', icon: '◎' },
  { label: 'Progress', icon: '▥' },
  { label: 'Profile', icon: '◉' },
];

function ActionCard({ icon, title, subtitle, onPress }: any) {
  return (
    <Pressable style={styles.actionCard} onPress={onPress}>
      <Text style={styles.actionIcon}>{icon}</Text>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.smallText}>{subtitle}</Text>
      <Text style={styles.cardArrow}>Explore →</Text>
    </Pressable>
  );
}

export default function App() {
  const [tab, setTab] = useState('Home');
  const [exam, setExam] = useState('JEE');
  const [notice, setNotice] = useState('');

  const notify = (message: string) => {
    setNotice(message);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <View style={styles.header}>
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>P</Text>
          </View>
          <View>
            <Text style={styles.brandName}>PRAGYA<Text style={{ color: C.cyan }}> BLITZ</Text></Text>
            <Text style={styles.brandSub}>YOUR INTELLIGENT LEARNING SPACE</Text>
          </View>
        </View>
        <Pressable style={styles.bell} onPress={() => notify('Notifications coming soon')}>
          <Text style={styles.bellText}>♧</Text>
          <View style={styles.dot} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.greeting}>
          <Text style={styles.eyebrow}>YOUR NEXT CHAPTER STARTS HERE</Text>
          <Text style={styles.heading}>Think bigger.</Text>
          <Text style={styles.headingAccent}>Achieve more.</Text>
          <Text style={styles.muted}>Your goals deserve a smarter strategy.</Text>
        </View>

        <View style={styles.examCard}>
          <View style={styles.examTop}>
            <View>
              <Text style={styles.label}>YOUR PREPARATION TRACK</Text>
              <Text style={styles.examTitle}>Choose your exam</Text>
            </View>
            <Text style={{ fontSize: 27 }}>🎯</Text>
          </View>
          <View style={styles.examRow}>
            {['JEE', 'NEET'].map((item) => (
              <Pressable
                key={item}
                onPress={() => setExam(item)}
                style={[styles.examButton, exam === item && styles.examSelected]}
              >
                <Text style={[styles.examButtonText, exam === item && styles.examSelectedText]}>
                  {item}
                </Text>
                <Text style={[styles.examHint, exam === item && styles.examSelectedText]}>
                  {item === 'JEE' ? 'MPC' : 'BiPC'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Your overview</Text>
            <Text style={styles.muted}>Small steps. Big results.</Text>
          </View>
          <Text style={styles.liveTag}>SAMPLE DATA</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🔥</Text>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Day streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🎯</Text>
            <Text style={styles.statNumber}>82%</Text>
            <Text style={styles.statLabel}>Accuracy</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⚡</Text>
            <Text style={styles.statNumber}>24</Text>
            <Text style={styles.statLabel}>Study hours</Text>
          </View>
        </View>

        <View style={styles.goalCard}>
          <View style={styles.goalHeader}>
            <View>
              <Text style={styles.goalTitle}>Today's mission</Text>
              <Text style={styles.smallText}>Keep your momentum going</Text>
            </View>
            <Text style={styles.goalPercent}>65%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
          <View style={styles.goalFooter}>
            <Text style={styles.smallText}>13 of 20 questions completed</Text>
            <Text style={styles.cyanText}>7 remaining</Text>
          </View>
        </View>

        <Pressable
          style={styles.aiCard}
          onPress={() => notify('Pragya AI Tutor module is coming next!')}
        >
          <View style={styles.aiTop}>
            <View style={styles.aiIcon}>
              <Text style={{ fontSize: 27 }}>✦</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.aiTag}>INTRODUCING</Text>
              <Text style={styles.aiTitle}>Pragya AI Tutor</Text>
            </View>
            <Text style={styles.aiSpark}>✧</Text>
          </View>
          <Text style={styles.aiDescription}>
            Stuck on a concept? Get ready for a smarter way to understand,
            explore and learn.
          </Text>
          <View style={styles.aiButton}>
            <Text style={styles.aiButtonText}>Meet your AI tutor  →</Text>
          </View>
        </Pressable>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Explore subjects</Text>
            <Text style={styles.muted}>Your exam, your learning journey.</Text>
          </View>
          <Text style={styles.cyanText}>{exam}  →</Text>
        </View>

        <View style={styles.subjectGrid}>
          {subjects
            .filter((s) => exam === 'JEE'
              ? s.name !== 'Biology'
              : s.name !== 'Mathematics')
            .map((subject) => (
              <Pressable
                key={subject.name}
                style={styles.subjectCard}
                onPress={() => notify(subject.name + ' learning module coming soon')}
              >
                <Text style={styles.subjectIcon}>{subject.icon}</Text>
                <Text style={styles.subjectName}>{subject.name}</Text>
                <Text style={styles.smallText}>{subject.sub}</Text>
                <Text style={[styles.subjectExplore, { color: subject.color }]}>
                  Start learning →
                </Text>
              </Pressable>
            ))}
        </View>

        <Text style={styles.sectionTitle}>Quick access</Text>
        <View style={styles.quickGrid}>
          <ActionCard icon="📝" title="Practice" subtitle="Sharpen your skills" onPress={() => setTab('Practice')} />
          <ActionCard icon="🏆" title="Mock tests" subtitle="Test your preparation" onPress={() => notify('Mock tests module coming soon')} />
          <ActionCard icon="📚" title="PYQ Library" subtitle="Previous year questions" onPress={() => notify('PYQ Library coming soon')} />
          <ActionCard icon="📊" title="Analytics" subtitle="Track your progress" onPress={() => setTab('Progress')} />
        </View>

        <View style={styles.quoteCard}>
          <Text style={styles.quoteMark}>“</Text>
          <Text style={styles.quote}>
            Consistency creates results that motivation alone never can.
          </Text>
          <Text style={styles.quoteBy}>THE PRAGYA MINDSET</Text>
        </View>

        <View style={{ height: 25 }} />
      </ScrollView>

      {notice !== '' && (
        <Pressable style={styles.notice} onPress={() => setNotice('')}>
          <Text style={styles.noticeText}>{notice}     ✕</Text>
        </Pressable>
      )}

      <View style={styles.bottomNav}>
        {navItems.map((item) => (
          <Pressable
            key={item.label}
            style={styles.navItem}
            onPress={() => {
              setTab(item.label);
              if (item.label !== 'Home') {
                setNotice(item.label + ' screen is under development');
              } else {
                setNotice('');
              }
            }}
          >
            <Text style={[styles.navIcon, tab === item.label && styles.navActive]}>
              {item.icon}
            </Text>
            <Text style={[styles.navLabel, tab === item.label && styles.navActive]}>
              {item.label}
            </Text>
            {tab === item.label && <View style={styles.navIndicator} />}
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    height: 68, paddingHorizontal: 20, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between',
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  logo: {
    width: 40, height: 40, borderRadius: 13, backgroundColor: C.cyan,
    justifyContent: 'center', alignItems: 'center',
  },
  logoText: { color: C.bg, fontSize: 25, fontWeight: '900' },
  brandName: { color: C.white, fontSize: 17, fontWeight: '900', letterSpacing: 1.2 },
  brandSub: { color: C.muted, fontSize: 8, letterSpacing: 1 },
  bell: {
    width: 39, height: 39, borderRadius: 13, backgroundColor: C.card,
    justifyContent: 'center', alignItems: 'center',
  },
  bellText: { color: C.white, fontSize: 22 },
  dot: { position: 'absolute', width: 7, height: 7, borderRadius: 5, backgroundColor: C.cyan, top: 8, right: 9 },
  scroll: { paddingHorizontal: 19, paddingTop: 25 },
  greeting: { marginBottom: 24 },
  eyebrow: { color: C.cyan, fontSize: 9, fontWeight: '800', letterSpacing: 1.5, marginBottom: 12 },
  heading: { color: C.white, fontSize: 32, fontWeight: '900', letterSpacing: -1 },
  headingAccent: { color: C.cyan, fontSize: 32, fontWeight: '900', letterSpacing: -1 },
  muted: { color: C.muted, fontSize: 12, marginTop: 5 },
  examCard: { backgroundColor: C.card, padding: 17, borderRadius: 19, borderWidth: 1, borderColor: C.border, marginBottom: 25 },
  examTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  label: { color: C.cyan, fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  examTitle: { color: C.white, fontSize: 17, fontWeight: '800', marginTop: 5 },
  examRow: { flexDirection: 'row', gap: 10 },
  examButton: { flex: 1, borderRadius: 12, padding: 12, backgroundColor: C.card2, borderWidth: 1, borderColor: C.border },
  examSelected: { backgroundColor: C.cyan, borderColor: C.cyan },
  examButtonText: { color: C.white, fontWeight: '900', fontSize: 17, textAlign: 'center' },
  examHint: { color: C.muted, fontSize: 10, textAlign: 'center', marginTop: 3 },
  examSelectedText: { color: C.bg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13, marginTop: 5 },
  sectionTitle: { color: C.white, fontSize: 19, fontWeight: '900' },
  liveTag: { color: C.green, fontSize: 8, fontWeight: '800', letterSpacing: 0.8 },
  statsRow: { flexDirection: 'row', gap: 9, marginBottom: 15 },
  statCard: { flex: 1, backgroundColor: C.card, borderRadius: 15, padding: 12, borderWidth: 1, borderColor: C.border },
  statIcon: { fontSize: 19, marginBottom: 8 },
  statNumber: { color: C.white, fontSize: 20, fontWeight: '900' },
  statLabel: { color: C.muted, fontSize: 9, marginTop: 4 },
  goalCard: { backgroundColor: C.card, padding: 16, borderRadius: 17, borderWidth: 1, borderColor: C.border, marginBottom: 22 },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  goalTitle: { color: C.white, fontSize: 15, fontWeight: '800' },
  smallText: { color: C.muted, fontSize: 10, marginTop: 4 },
  goalPercent: { color: C.cyan, fontSize: 22, fontWeight: '900' },
  progressTrack: { height: 7, backgroundColor: C.card2, borderRadius: 8, marginTop: 15, overflow: 'hidden' },
  progressFill: { height: '100%', width: '65%', backgroundColor: C.cyan, borderRadius: 8 },
  goalFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  cyanText: { color: C.cyan, fontSize: 10, fontWeight: '800' },
  aiCard: { backgroundColor: '#102D42', padding: 17, borderRadius: 19, borderWidth: 1, borderColor: '#1A657D', marginBottom: 26 },
  aiTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  aiIcon: { width: 46, height: 46, backgroundColor: '#1A4960', borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  aiTag: { color: C.cyan, fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  aiTitle: { color: C.white, fontSize: 19, fontWeight: '900', marginTop: 3 },
  aiSpark: { color: C.cyan, fontSize: 28 },
  aiDescription: { color: '#B4C7D9', fontSize: 12, lineHeight: 19, marginTop: 14 },
  aiButton: { backgroundColor: C.cyan, borderRadius: 11, padding: 13, marginTop: 15, alignItems: 'center' },
  aiButtonText: { color: C.bg, fontSize: 12, fontWeight: '900' },
  subjectGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 25 },
  subjectCard: { width: '48%', flexGrow: 1, backgroundColor: C.card, borderRadius: 16, borderWidth: 1, borderColor: C.border, padding: 14 },
  subjectIcon: { fontSize: 25, marginBottom: 12 },
  subjectName: { color: C.white, fontSize: 14, fontWeight: '900' },
  subjectExplore: { fontSize: 10, fontWeight: '800', marginTop: 13 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 },
  actionCard: { width: '48%', flexGrow: 1, backgroundColor: C.card, padding: 14, borderRadius: 15, borderWidth: 1, borderColor: C.border },
  actionIcon: { fontSize: 24, marginBottom: 10 },
  actionTitle: { color: C.white, fontSize: 13, fontWeight: '900' },
  cardArrow: { color: C.cyan, fontSize: 10, fontWeight: '800', marginTop: 12 },
  quoteCard: { marginTop: 25, backgroundColor: C.card, padding: 18, borderRadius: 16, borderLeftWidth: 3, borderLeftColor: C.cyan },
  quoteMark: { color: C.cyan, fontSize: 35, height: 35 },
  quote: { color: C.white, fontSize: 14, lineHeight: 22, fontWeight: '700' },
  quoteBy: { color: C.muted, fontSize: 9, letterSpacing: 1.5, marginTop: 12 },
  bottomNav: { height: 65, flexDirection: 'row', backgroundColor: '#0D1829', borderTopWidth: 1, borderTopColor: C.border, justifyContent: 'space-around', alignItems: 'center' },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', height: '100%' },
  navIcon: { color: C.muted, fontSize: 21 },
  navLabel: { color: C.muted, fontSize: 9, marginTop: 3 },
  navActive: { color: C.cyan, fontWeight: '900' },
  navIndicator: { position: 'absolute', top: 0, width: 23, height: 2, backgroundColor: C.cyan, borderRadius: 3 },
  notice: { position: 'absolute', bottom: 75, left: 18, right: 18, backgroundColor: C.card2, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: C.cyan },
  noticeText: { color: C.white, fontSize: 12, textAlign: 'center' },
});
        
