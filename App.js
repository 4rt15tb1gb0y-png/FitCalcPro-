import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Modal } from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('calc'); 
  const [gender, setGender] = useState('male');
  const [ves, setVes] = useState('71.8');
  const [rost, setRost] = useState('169');
  const [vozrast, setVozrast] = useState('26');
  const [goal, setGoal] = useState('2');
  
  const [resultData, setResultData] = useState({ minKcal: 0, maxKcal: 0, targetKcal: 0, goalText: '', p: 0, f: 0, c: 0 });
  
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('bju'); 
  const [modalDay, setModalDay] = useState(null);

  const calculate = () => {
    let v = parseFloat(ves) || 0;
    let r = parseFloat(rost) || 0;
    let a = parseInt(vozrast) || 0;
    
    let bmr = gender === 'male' 
      ? (10 * v) + (6.25 * r) - (5 * a) + 5 
      : (10 * v) + (6.25 * r) - (5 * a) - 161;
      
    let norma = bmr * 1.55;
    let minKcal, maxKcal, goalText;

    if (goal === '1') { minKcal = Math.round(norma * 0.8); maxKcal = Math.round(norma * 0.85); goalText = 'Похудение'; }
    else if (goal === '3') { minKcal = Math.round(norma * 1.1); maxKcal = Math.round(norma * 1.2); goalText = 'Набор массы'; }
    else { minKcal = Math.round(norma * 0.95); maxKcal = Math.round(norma * 1.05); goalText = 'Поддержание'; }

    let targetKcal = Math.round((minKcal + maxKcal) / 2);
    
    let protein = Math.round(v * 2);
    let fat = Math.round(v * 0.9);
    let carbs = Math.round((targetKcal - (protein * 4) - (fat * 9)) / 4);
    
    setResultData({ minKcal, maxKcal, targetKcal, goalText, p: protein, f: fat, c: carbs });
    setScreen('result'); 
  };

  const db = {
    "Гречка 150г": { b: 5, f: 1, c: 30, kcal: 150, price: 120 },
    "Рис 150г": { b: 4, f: 1, c: 35, kcal: 160, price: 100 },
    "Пшено 150г": { b: 4, f: 1, c: 30, kcal: 150, price: 80 },
    "Макароны 150г": { b: 5, f: 1, c: 35, kcal: 180, price: 150 },
    "Картофель 200г": { b: 4, f: 0, c: 30, kcal: 140, price: 60 },
    "Овсянка 50г": { b: 6, f: 3, c: 30, kcal: 170, price: 120 },
    "Куриная грудка 150г": { b: 33, f: 3, c: 0, kcal: 165, price: 380 },
    "Индейка 150г": { b: 30, f: 4, c: 0, kcal: 150, price: 450 },
    "Говядина 120г": { b: 25, f: 10, c: 0, kcal: 190, price: 650 },
    "Тушенка 150г": { b: 15, f: 20, c: 0, kcal: 250, price: 400 },
    "Котлеты куриные 150г": { b: 20, f: 12, c: 5, kcal: 200, price: 450 },
    "Купаты 150г": { b: 18, f: 25, c: 2, kcal: 280, price: 550 },
    "Белая рыба 180г": { b: 32, f: 2, c: 0, kcal: 150, price: 350 },
    "Яйца 2шт": { b: 12, f: 10, c: 0, kcal: 140, price: 120 }, 
    "Творог 150г": { b: 25, f: 7, c: 4, kcal: 180, price: 280 },
    "Сыр 40г": { b: 10, f: 12, c: 0, kcal: 150, price: 700 },
    "Овощи 200г": { b: 4, f: 0, c: 10, kcal: 50, price: 150 },
    "Фрукты 150г": { b: 1, f: 0, c: 20, kcal: 80, price: 120 },
    "Орехи 30г": { b: 6, f: 15, c: 6, kcal: 180, price: 900 },
    "Масло 1 ст.л.": { b: 0, f: 15, c: 0, kcal: 130, price: 200 }
  };

  const getBju = (food) => db[food] || { b: 0, f: 0, c: 0, kcal: 0, price: 0 };

  const generateDay = (i) => {
    const dayNames = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
    
    const carbs = ["Гречка 150г", "Рис 150г", "Пшено 150г", "Макароны 150г", "Картофель 200г", "Овсянка 50г"];
    const proteins = ["Куриная грудка 150г", "Индейка 150г", "Говядина 120г", "Тушенка 150г", "Котлеты куриные 150г", "Купаты 150г", "Белая рыба 180г"];
    
    let b_carb = carbs[i % carbs.length];
    let b_prot = i % 2 === 0 ? "Яйца 2шт" : "Творог 150г";
    let b_fruit = "Фрукты 150г";
    
    let l_carb = carbs[(i + 2) % carbs.length];
    let l_prot = proteins[i % proteins.length];
    let l_veg = "Овощи 200г";

    let d_prot = i % 3 === 0 ? "Белая рыба 180г" : "Куриная грудка 150г";
    let d_veg = "Овощи 200г";
    let d_fat = i % 2 === 0 ? "Орехи 30г" : "Масло 1 ст.л.";

    const meals = [
      { name: "Завтрак", items: [b_carb, b_prot, b_fruit] },
      { name: "Обед", items: [l_carb, l_prot, l_veg] },
      { name: "Ужин", items: [d_prot, d_veg, d_fat] }
    ];

    let totalB = 0, totalF = 0, totalC = 0, totalKcal = 0, totalPrice = 0;
    let mealsData = [];

    meals.forEach(meal => {
      let mB = 0, mF = 0, mC = 0, mKcal = 0, mPrice = 0;
      meal.items.forEach(item => {
        const data = getBju(item);
        mB += data.b; mF += data.f; mC += data.c; mKcal += data.kcal;
        const weightMatch = item.match(/(\d+)г/);
        const weight = weightMatch ? parseInt(weightMatch[1]) : 100;
        const pricePerGram = data.price / 1000;
        mPrice += pricePerGram * weight;
      });
      totalB += mB; totalF += mF; totalC += mC; totalKcal += mKcal; totalPrice += mPrice;
      mealsData.push({ name: meal.name, items: meal.items, b: mB, f: mF, c: mC, kcal: mKcal, price: mPrice });
    });

    return { day: dayNames[i], meals: mealsData, totalB, totalF, totalC, totalKcal, totalPrice };
  };

  const BjuBadge = ({ label, value, isGreen, isLight, isKcal }) => (
    <View style={[styles.badge, isGreen && styles.badgeGreen, isLight && styles.badgeLight]}>
      <Text style={[styles.badgeLabel, isLight && styles.badgeLabelLight]}>{label}: </Text>
      <Text style={[styles.badgeValue, isGreen && styles.badgeValueGreen, isLight && styles.badgeValueLight]}>{value}</Text>
      <Text style={[styles.badgeUnit, isLight && styles.badgeUnitLight]}>{isKcal ? 'ккал' : 'г'}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {screen === 'calc' && (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>FitCalc Pro</Text>
          <Text style={styles.subtitle}>Умный расчет питания</Text>
          
          <Text style={styles.label}>Ваш пол:</Text>
          <View style={styles.row}>
            <TouchableOpacity style={[styles.toggleBtn, gender === 'male' && styles.toggleActive]} onPress={() => setGender('male')}>
              <Text style={styles.toggleText}>Мужчина</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.toggleBtn, gender === 'female' && styles.toggleActive]} onPress={() => setGender('female')}>
              <Text style={styles.toggleText}>Женщина</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Вес (кг):</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={ves} onChangeText={setVes} />
          <Text style={styles.label}>Рост (см):</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={rost} onChangeText={setRost} />
          <Text style={styles.label}>Возраст (лет):</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={vozrast} onChangeText={setVozrast} />

          <Text style={styles.label}>Цель:</Text>
          <View style={styles.row}>
            <TouchableOpacity style={[styles.goalBtn, goal === '1' && styles.goalActive]} onPress={() => setGoal('1')}><Text style={styles.goalText}>Похудение</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.goalBtn, goal === '2' && styles.goalActive]} onPress={() => setGoal('2')}><Text style={styles.goalText}>Поддержание</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.goalBtn, goal === '3' && styles.goalActive]} onPress={() => setGoal('3')}><Text style={styles.goalText}>Набор массы</Text></TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.mainBtn} onPress={calculate}>
            <Text style={styles.mainBtnText}>РАССЧИТАТЬ</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === 'result' && (
        <ScrollView contentContainerStyle={styles.resultScreen}>
          <Text style={styles.title}>Ваш результат</Text>
          <View style={styles.resultCard}>
            <Text style={styles.resultGoal}>Цель: {resultData.goalText}</Text>
            <View style={styles.divider} />
            <Text style={styles.resultText}>Диапазон калорий: <Text style={styles.highlight}>{resultData.minKcal} - {resultData.maxKcal} ккал</Text></Text>
            <Text style={styles.resultText}>Средняя норма: <Text style={styles.highlight}>~{resultData.targetKcal} ккал</Text></Text>
            <View style={styles.divider} />
            <Text style={[styles.resultText, {marginBottom: 15, fontWeight: 'bold'}]}>Рекомендуемое БЖУ:</Text>
            <View style={styles.badgesRow}>
              <BjuBadge label="Б" value={resultData.p} />
              <BjuBadge label="Ж" value={resultData.f} />
              <BjuBadge label="У" value={resultData.c} />
            </View>
          </View>
          <TouchableOpacity style={styles.mainBtn} onPress={() => setScreen('menu')}>
            <Text style={styles.mainBtnText}>СОСТАВИТЬ МЕНЮ НА НЕДЕЛЮ</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.backBtn} onPress={() => setScreen('calc')}>
            <Text style={styles.backBtnText}>⬅ Вернуться назад</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === 'menu' && (
        <ScrollView contentContainerStyle={styles.menuContent}>
          <Text style={styles.menuTitle}>FitCalc PRO</Text>
          <Text style={styles.menuSubtitle}>План на неделю ({resultData.targetKcal} ккал/день)</Text>
          
          {[0,1,2,3,4,5,6].map((i) => {
            let data = generateDay(i);
            return (
              <View key={i} style={styles.card}>
                <Text style={styles.cardTitle}>{data.day}</Text>
                
                {data.meals.map((meal, idx) => (
                  <View key={idx} style={styles.mealBlock}>
                    <Text style={styles.mealLabel}>{meal.name}:</Text>
                    
                    <View style={styles.productsContainer}>
                       {meal.items.map((item, itemIdx) => (
                         <View key={itemIdx} style={styles.productBadge}>
                           <Text style={styles.productText}>{item}</Text>
                         </View>
                       ))}
                    </View>

                    <View style={styles.badgesRowSmall}>
                      <BjuBadge label="Б" value={meal.b} isLight={true} />
                      <BjuBadge label="Ж" value={meal.f} isLight={true} />
                      <BjuBadge label="У" value={meal.c} isLight={true} />
                      <BjuBadge label="~" value={meal.kcal} isGreen isLight={true} isKcal={true} />
                    </View>
                  </View>
                ))}

                <View style={styles.cardFooter}>
                  <TouchableOpacity style={styles.bjuBtn} onPress={() => { setModalDay(data); setModalType('bju'); setModalVisible(true); }}>
                    <Text style={styles.bjuBtnText}>📊 Итог БЖУ</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.priceBtn} onPress={() => { setModalDay(data); setModalType('price'); setModalVisible(true); }}>
                    <Text style={styles.bjuBtnText}>💰 Прайс-лист</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}

          <TouchableOpacity style={styles.backBtn} onPress={() => setScreen('result')}>
            <Text style={styles.backBtnText}>⬅ НАЗАД К РЕЗУЛЬТАТУ</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {modalType === 'bju' ? (
              <>
                <Text style={styles.modalTitle}>БЖУ за {modalDay?.day}</Text>
                {modalDay?.meals.map((m, idx) => (
                  <View key={idx} style={styles.modalMealCard}>
                    <Text style={styles.modalMealTitle}>{m.name}</Text>
                    <View style={styles.productsContainer}>
                       {m.items.map((item, itemIdx) => (
                         <View key={itemIdx} style={styles.productBadgeDark}>
                           <Text style={styles.productTextLight}>{item}</Text>
                         </View>
                       ))}
                    </View>
                    <View style={styles.badgesRowSmall}>
                      <BjuBadge label="Б" value={m.b} />
                      <BjuBadge label="Ж" value={m.f} />
                      <BjuBadge label="У" value={m.c} />
                      <BjuBadge label="~" value={m.kcal} isGreen isKcal={true} />
                    </View>
                  </View>
                ))}
                <View style={styles.modalTotal}>
                  <Text style={styles.modalTotalText}>Итого за день: ~{modalDay?.totalKcal} ккал</Text>
                  <View style={styles.badgesRowSmall}>
                    <BjuBadge label="Б" value={modalDay?.totalB} isGreen />
                    <BjuBadge label="Ж" value={modalDay?.totalF} isGreen />
                    <BjuBadge label="У" value={modalDay?.totalC} isGreen />
                  </View>
                </View>
              </>
            ) : (
              <>
                <Text style={styles.modalTitle}>Цены за {modalDay?.day}</Text>
                <Text style={{color: '#94a3b8', textAlign: 'center', marginBottom: 15, fontSize: 12}}>* Средние цены (2025-2026)</Text>
                {modalDay?.meals.map((m, idx) => (
                  <View key={idx} style={styles.modalMealCard}>
                    <Text style={styles.modalMealTitle}>{m.name}</Text>
                    <View style={styles.productsContainer}>
                       {m.items.map((item, itemIdx) => (
                         <View key={itemIdx} style={styles.productBadgeDark}>
                           <Text style={styles.productTextLight}>{item}</Text>
                         </View>
                       ))}
                    </View>
                    <Text style={{color: '#a78bfa', fontWeight: 'bold', marginTop: 5}}>≈ {Math.round(m.price)} ₽</Text>
                  </View>
                ))}
                <View style={styles.modalTotalPrice}>
                  <Text style={styles.modalTotalText}>Итого на день: ≈ {Math.round(modalDay?.totalPrice)} ₽</Text>
                </View>
              </>
            )}
            <TouchableOpacity style={styles.closeBtn} onPress={() => setModalVisible(false)}>
              <Text style={styles.mainBtnText}>ЗАКРЫТЬ</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e' },
  scrollContent: { padding: 20, paddingTop: 40 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#a78bfa', textAlign: 'center', textShadowColor: 'rgba(167,139,250,0.3)', textShadowOffset: {width: 0, height: 0}, textShadowRadius: 10, letterSpacing: 1 },
  subtitle: { fontSize: 14, color: '#94a3b8', textAlign: 'center', marginBottom: 20 },
  label: { color: '#cbd5e1', fontWeight: '600', marginTop: 15, marginBottom: 5 },
  input: { backgroundColor: '#252540', color: '#fff', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#3b3b5c', fontSize: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
  toggleBtn: { flex: 1, padding: 12, backgroundColor: '#252540', borderRadius: 12, marginHorizontal: 5, alignItems: 'center', borderWidth: 1, borderColor: '#3b3b5c' },
  toggleActive: { backgroundColor: '#a78bfa', borderColor: '#a78bfa' },
  toggleText: { color: '#fff', fontWeight: 'bold' },
  goalBtn: { flex: 1, padding: 10, backgroundColor: '#252540', borderRadius: 12, marginHorizontal: 2, alignItems: 'center', borderWidth: 1, borderColor: '#3b3b5c' },
  goalActive: { backgroundColor: '#8b5cf6', borderColor: '#8b5cf6' },
  goalText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  mainBtn: { backgroundColor: '#8b5cf6', padding: 18, borderRadius: 12, marginTop: 30, alignItems: 'center', shadowColor: '#8b5cf6', shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.4, shadowRadius: 5 },
  mainBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  
  resultScreen: { padding: 20, paddingTop: 60, flexGrow: 1, justifyContent: 'center' },
  resultCard: { backgroundColor: '#252540', padding: 25, borderRadius: 16, borderWidth: 1, borderColor: '#3b3b5c', marginTop: 20, marginBottom: 20 },
  resultGoal: { fontSize: 20, color: '#a78bfa', fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  divider: { height: 1, backgroundColor: '#3b3b5c', marginVertical: 15 },
  resultText: { fontSize: 16, color: '#e2e8f0', marginBottom: 10, textAlign: 'center' },
  highlight: { color: '#a78bfa', fontWeight: 'bold', fontSize: 18 },
  
  menuContent: { padding: 15, paddingTop: 40, paddingBottom: 40 },
  menuTitle: { fontSize: 28, fontWeight: 'bold', color: '#a78bfa', textAlign: 'center' },
  menuSubtitle: { fontSize: 16, fontWeight: 'bold', color: '#e2e8f0', textAlign: 'center', marginBottom: 20, backgroundColor: '#252540', padding: 10, borderRadius: 20, alignSelf: 'center', borderWidth: 1, borderColor: '#3b3b5c' },
  card: { backgroundColor: '#252540', borderRadius: 16, padding: 15, marginBottom: 15, borderWidth: 1, borderColor: '#3b3b5c' },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#a78bfa', marginBottom: 15, borderBottomWidth: 1, borderBottomColor: '#3b3b5c', paddingBottom: 8 },
  mealBlock: { marginBottom: 15 },
  mealLabel: { fontWeight: 'bold', color: '#7dd3fc', fontSize: 14, marginBottom: 8 },
  
  productsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8 },
  productBadge: { backgroundColor: 'rgba(167,139,250,0.08)', paddingVertical: 5, paddingHorizontal: 8, borderRadius: 8, borderWidth: 1, borderColor: 'rgba(167,139,250,0.2)' },
  productText: { color: '#e2e8f0', fontSize: 13 },
  
  productBadgeDark: { backgroundColor: '#2a2a45', paddingVertical: 5, paddingHorizontal: 8, borderRadius: 8, borderWidth: 1, borderColor: '#3b3b5c' },
  productTextLight: { color: '#e2e8f0', fontSize: 13 },

  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, borderTopWidth: 1, borderTopColor: '#3b3b5c', paddingTop: 15, gap: 10 },
  bjuBtn: { flex: 1, backgroundColor: '#3b82f6', padding: 12, borderRadius: 10, alignItems: 'center' },
  priceBtn: { flex: 1, backgroundColor: '#10b981', padding: 12, borderRadius: 10, alignItems: 'center' },
  bjuBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  
  backBtn: { backgroundColor: '#252540', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 10, borderWidth: 1, borderColor: '#3b3b5c' },
  backBtnText: { color: '#a78bfa', fontWeight: 'bold' },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 15, 25, 0.9)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { backgroundColor: '#252540', borderRadius: 16, padding: 20, width: '100%', maxHeight: '85%', borderWidth: 1, borderColor: '#a78bfa', shadowColor: '#a78bfa', shadowOffset: {width: 0, height: 0}, shadowOpacity: 0.3, shadowRadius: 15 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 20, backgroundColor: '#1a1a2e', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#3b3b5c' },
  modalMealCard: { backgroundColor: '#1a1a2e', padding: 15, borderRadius: 12, marginBottom: 12, borderLeftWidth: 3, borderLeftColor: '#7dd3fc' },
  modalMealTitle: { color: '#7dd3fc', fontWeight: 'bold', fontSize: 15, marginBottom: 6 },
  modalTotal: { backgroundColor: '#1a1a2e', padding: 15, borderRadius: 12, marginTop: 10, borderWidth: 1, borderColor: '#10b981', alignItems: 'center' },
  modalTotalPrice: { backgroundColor: '#1a1a2e'