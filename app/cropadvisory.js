// app/(tabs)/cropadvisory.js
import { useRouter } from 'expo-router';
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const CropAdvisoryScreen = () => {
  const router = useRouter();
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [selectedSoil, setSelectedSoil] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [budget, setBudget] = useState("");
  const [showCropModal, setShowCropModal] = useState(false);
  const [showSoilModal, setShowSoilModal] = useState(false);
  const [showSeasonModal, setShowSeasonModal] = useState(false);
  const [advisory, setAdvisory] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock data for crop advisory
  const crops = [
    { id: "1", name: "Wheat", nameHi: "गेहूं", icon: "🌾", season: "Rabi" },
    { id: "2", name: "Rice", nameHi: "चावल", icon: "🌾", season: "Kharif" },
    { id: "3", name: "Cotton", nameHi: "कपास", icon: "☁", season: "Kharif" },
    { id: "4", name: "Sugarcane", nameHi: "गन्ना", icon: "🎋", season: "Both" },
    { id: "5", name: "Maize", nameHi: "मक्का", icon: "🌽", season: "Both" },
    { id: "6", name: "Soybean", nameHi: "सोयाबीन", icon: "🫘", season: "Kharif" },
    { id: "7", name: "Mustard", nameHi: "सरसों", icon: "🌻", season: "Rabi" },
    { id: "8", name: "Potato", nameHi: "आलू", icon: "🥔", season: "Rabi" },
  ];

  const soilTypes = [
    {
      id: "1",
      name: "Black Soil",
      nameHi: "काली मिट्टी",
      icon: "⚫",
      description: "Rich in nutrients, good for cotton | पोषक तत्वों से भरपूर, कपास के लिए अच्छी",
    },
    {
      id: "2",
      name: "Red Soil",
      nameHi: "लाल मिट्टी",
      icon: "🔴",
      description: "Good for rice, sugarcane | चावल, गन्ने के लिए अच्छी",
    },
    {
      id: "3",
      name: "Alluvial Soil",
      nameHi: "जलोढ़ मिट्टी",
      icon: "🟤",
      description: "Best for wheat, rice | गेहूं, चावल के लिए सबसे अच्छी",
    },
    {
      id: "4",
      name: "Sandy Soil",
      nameHi: "रेतीली मिट्टी",
      icon: "🟡",
      description: "Good drainage, suitable for groundnut | अच्छी जल निकासी, मूंगफली के लिए उपयुक्त",
    },
    {
      id: "5",
      name: "Clay Soil",
      nameHi: "चिकनी मिट्टी",
      icon: "🔵",
      description: "Water retention, good for rice | पानी रोकने वाली, चावल के लिए अच्छी",
    },
  ];

  const seasons = [
    { id: "1", name: "Kharif", nameHi: "खरीफ", icon: "🌧", months: "June - October | जून - अक्टूबर" },
    { id: "2", name: "Rabi", nameHi: "रबी", icon: "❄", months: "November - April | नवंबर - अप्रैल" },
    { id: "3", name: "Zaid", nameHi: "जायद", icon: "☀", months: "April - June | अप्रैल - जून" },
  ];

  const advisoryDatabase = {
    "wheat-alluvial-rabi": {
      recommendation: "Excellent Choice! | बेहतरीन विकल्प!",
      description: "Wheat thrives in alluvial soil during Rabi season | रबी के मौसम में जलोढ़ मिट्टी में गेहूं बहुत अच्छा होता है",
      steps: [
        "Prepare field in October-November | अक्टूबर-नवंबर में खेत तैयार करें",
        "Sow seeds in November-December | नवंबर-दिसंबर में बुआई करें",
        "Apply fertilizers: 120kg N, 60kg P, 40kg K per hectare | खाद डालें: 120 किग्रा नाइट्रोजन, 60 किग्रा फास्फोरस, 40 किग्रा पोटाश प्रति हेक्टेयर",
        "Irrigate 4-6 times during growing period | बढ़ने के दौरान 4-6 बार सिंचाई करें",
        "Harvest in March-April | मार्च-अप्रैल में कटाई करें",
      ],
      expectedYield: "35-40 quintals per hectare | 35-40 क्विंटल प्रति हेक्टेयर",
      estimatedProfit: "₹25,000-30,000 per hectare | ₹25,000-30,000 प्रति हेक्टेयर",
      warnings: ["Monitor for rust disease | रतुआ रोग से बचाव करें", "Avoid late sowing | देर से बुआई न करें"],
    },
    "rice-clay-kharif": {
      recommendation: "Perfect Match! | बिल्कुल सही मेल!",
      description: "Rice is ideal for clay soil in Kharif season | खरीफ के मौसम में चिकनी मिट्टी चावल के लिए आदर्श है",
      steps: [
        "Prepare nursery in May-June | मई-जून में नर्सरी तैयार करें",
        "Transplant in June-July | जून-जुलाई में रोपाई करें",
        "Apply fertilizers: 100kg N, 50kg P, 50kg K per hectare | खाद डालें: 100 किग्रा नाइट्रोजन, 50 किग्रा फास्फोरस, 50 किग्रा पोटाश प्रति हेक्टेयर",
        "Maintain water level 2-5cm | पानी का स्तर 2-5 सेमी बनाए रखें",
        "Harvest in October-November | अक्टूबर-नवंबर में कटाई करें",
      ],
      expectedYield: "50-60 quintals per hectare | 50-60 क्विंटल प्रति हेक्टेयर",
      estimatedProfit: "₹35,000-45,000 per hectare | ₹35,000-45,000 प्रति हेक्टेयर",
      warnings: ["Watch for blast disease | झुलसा रोग से सावधान रहें", "Control weeds early | खरपतवार जल्दी नियंत्रित करें"],
    },
    // Default advisory for other combinations
    default: {
      recommendation: "Good Selection | अच्छा चुनाव",
      description: "This combination can work with proper care | उचित देखभाल से यह संयोजन काम कर सकता है",
      steps: [
        "Prepare soil according to crop requirements | फसल की आवश्यकता के अनुसार मिट्टी तैयार करें",
        "Choose appropriate variety for your region | अपने क्षेत्र के लिए उपयुक्त किस्म चुनें",
        "Follow recommended fertilizer schedule | सुझाई गई खाद की मात्रा का पालन करें",
        "Monitor for pests and diseases | कीट और बीमारियों पर नजर रखें",
        "Harvest at right time for maximum yield | अधिकतम उत्पादन के लिए सही समय पर कटाई करें",
      ],
      expectedYield: "Varies by management | प्रबंधन के अनुसार अलग-अलग",
      estimatedProfit: "Depends on market prices | बाजार भाव पर निर्भर",
      warnings: ["Consult local experts | स्थानीय विशेषज्ञों से सलाह लें", "Monitor weather conditions | मौसम की स्थिति पर नजर रखें"],
    },
  };

  const generateAdvisory = () => {
    if (!selectedCrop || !selectedSoil || !selectedSeason) {
      Alert.alert(
        "अधूरी जानकारी | Incomplete Information",
        "कृपया फसल, मिट्टी और मौसम का चयन करें | Please select crop, soil type, and season"
      );
      return;
    }

    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const key = `${selectedCrop.name.toLowerCase()}-${selectedSoil.name
        .toLowerCase()
        .replace(" ", "")}-${selectedSeason.name.toLowerCase()}`;
      const advisoryData = advisoryDatabase[key] || advisoryDatabase["default"];

      setAdvisory({
        ...advisoryData,
        crop: selectedCrop,
        soil: selectedSoil,
        season: selectedSeason,
        budget: budget,
      });
      setLoading(false);
    }, 2000);
  };

  const resetForm = () => {
    setSelectedCrop(null);
    setSelectedSoil(null);
    setSelectedSeason(null);
    setBudget("");
    setAdvisory(null);
  };

  const renderCropItem = ({ item }) => (
    <TouchableOpacity
      style={styles.modalItem}
      onPress={() => {
        setSelectedCrop(item);
        setShowCropModal(false);
      }}
    >
      <Text style={styles.modalItemIcon}>{item.icon}</Text>
      <View style={styles.modalItemText}>
        <Text style={styles.modalItemName}>{item.nameHi} | {item.name}</Text>
        <Text style={styles.modalItemDescription}>Season: {item.season}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderSoilItem = ({ item }) => (
    <TouchableOpacity
      style={styles.modalItem}
      onPress={() => {
        setSelectedSoil(item);
        setShowSoilModal(false);
      }}
    >
      <Text style={styles.modalItemIcon}>{item.icon}</Text>
      <View style={styles.modalItemText}>
        <Text style={styles.modalItemName}>{item.nameHi} | {item.name}</Text>
        <Text style={styles.modalItemDescription}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderSeasonItem = ({ item }) => (
    <TouchableOpacity
      style={styles.modalItem}
      onPress={() => {
        setSelectedSeason(item);
        setShowSeasonModal(false);
      }}
    >
      <Text style={styles.modalItemIcon}>{item.icon}</Text>
      <View style={styles.modalItemText}>
        <Text style={styles.modalItemName}>{item.nameHi} | {item.name}</Text>
        <Text style={styles.modalItemDescription}>{item.months}</Text>
      </View>
    </TouchableOpacity>
  );

  if (advisory) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backButton}>← वापस</Text>
          </TouchableOpacity>
          <Text style={styles.title}>🌾 फसल सलाह | Crop Advisory</Text>
          <View style={{ width: 60 }} />
        </View>

        <View style={styles.advisoryContainer}>
          {/* Selection Summary */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>आपका चुनाव | Your Selection</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>फसल | Crop:</Text>
              <Text style={styles.summaryValue}>
                {advisory.crop.icon} {advisory.crop.nameHi} | {advisory.crop.name}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>मिट्टी | Soil:</Text>
              <Text style={styles.summaryValue}>
                {advisory.soil.icon} {advisory.soil.nameHi}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>मौसम | Season:</Text>
              <Text style={styles.summaryValue}>
                {advisory.season.icon} {advisory.season.nameHi}
              </Text>
            </View>
            {budget && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>बजट | Budget:</Text>
                <Text style={styles.summaryValue}>₹{budget}</Text>
              </View>
            )}
          </View>

          {/* Recommendation */}
          <View style={styles.recommendationCard}>
            <Text style={styles.recommendationTitle}>
              ✅ {advisory.recommendation}
            </Text>
            <Text style={styles.recommendationDescription}>
              {advisory.description}
            </Text>
          </View>

          {/* Steps */}
          <View style={styles.stepsCard}>
            <Text style={styles.stepsTitle}>📋 चरणबद्ध गाइड | Step-by-Step Guide</Text>
            {advisory.steps.map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <Text style={styles.stepNumber}>{index + 1}</Text>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>

          {/* Yield & Profit */}
          <View style={styles.metricsContainer}>
            <View style={styles.metricCard}>
              <Text style={styles.metricIcon}>📊</Text>
              <Text style={styles.metricLabel}>अपेक्षित उत्पादन{'\n'}Expected Yield</Text>
              <Text style={styles.metricValue}>{advisory.expectedYield}</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricIcon}>💰</Text>
              <Text style={styles.metricLabel}>अनुमानित लाभ{'\n'}Estimated Profit</Text>
              <Text style={styles.metricValue}>{advisory.estimatedProfit}</Text>
            </View>
          </View>

          {/* Warnings */}
          {advisory.warnings.length > 0 && (
            <View style={styles.warningsCard}>
              <Text style={styles.warningsTitle}>⚠ महत्वपूर्ण चेतावनी | Important Warnings</Text>
              {advisory.warnings.map((warning, index) => (
                <Text key={index} style={styles.warningText}>
                  • {warning}
                </Text>
              ))}
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.newAdvisoryButton}
              onPress={resetForm}
            >
              <Text style={styles.newAdvisoryText}>नई सलाह लें | Get New Advisory</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← वापस</Text>
        </TouchableOpacity>
        <Text style={styles.title}>🌾 फसल सलाह | Crop Advisory</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.formContainer}>
        {/* Crop Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>फसल चुनें | Select Crop *</Text>
          <TouchableOpacity
            style={[styles.selector, selectedCrop && styles.selectorSelected]}
            onPress={() => setShowCropModal(true)}
          >
            <Text
              style={[
                styles.selectorText,
                selectedCrop && styles.selectorTextSelected,
              ]}
            >
              {selectedCrop
                ? `${selectedCrop.icon} ${selectedCrop.nameHi} | ${selectedCrop.name}`
                : "अपनी फसल चुनें | Choose your crop"}
            </Text>
            <Text style={styles.selectorArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Soil Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>मिट्टी चुनें | Select Soil Type *</Text>
          <TouchableOpacity
            style={[styles.selector, selectedSoil && styles.selectorSelected]}
            onPress={() => setShowSoilModal(true)}
          >
            <Text
              style={[
                styles.selectorText,
                selectedSoil && styles.selectorTextSelected,
              ]}
            >
              {selectedSoil
                ? `${selectedSoil.icon} ${selectedSoil.nameHi}`
                : "मिट्टी का प्रकार चुनें | Choose soil type"}
            </Text>
            <Text style={styles.selectorArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Season Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>मौसम चुनें | Select Season *</Text>
          <TouchableOpacity
            style={[styles.selector, selectedSeason && styles.selectorSelected]}
            onPress={() => setShowSeasonModal(true)}
          >
            <Text
              style={[
                styles.selectorText,
                selectedSeason && styles.selectorTextSelected,
              ]}
            >
              {selectedSeason
                ? `${selectedSeason.icon} ${selectedSeason.nameHi}`
                : "मौसम चुनें | Choose season"}
            </Text>
            <Text style={styles.selectorArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Budget Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>बजट (वैकल्पिक) | Budget (Optional)</Text>
          <TextInput
            style={styles.textInput}
            value={budget}
            onChangeText={setBudget}
            placeholder="रुपयों में बजट दर्ज करें | Enter budget in rupees"
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
        </View>

        {/* Generate Advisory Button */}
        <TouchableOpacity
          style={[
            styles.generateButton,
            loading && styles.generateButtonDisabled,
          ]}
          onPress={generateAdvisory}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" size="small" />
          ) : (
            <Text style={styles.generateButtonText}>फसल सलाह प्राप्त करें | Get Crop Advisory</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Crop Modal */}
      <Modal visible={showCropModal} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>फसल चुनें | Select Crop</Text>
              <TouchableOpacity onPress={() => setShowCropModal(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={crops}
              renderItem={renderCropItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>

      {/* Soil Modal */}
      <Modal visible={showSoilModal} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>मिट्टी चुनें | Select Soil Type</Text>
              <TouchableOpacity onPress={() => setShowSoilModal(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={soilTypes}
              renderItem={renderSoilItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>

      {/* Season Modal */}
      <Modal visible={showSeasonModal} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>मौसम चुनें | Select Season</Text>
              <TouchableOpacity onPress={() => setShowSeasonModal(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={seasons}
              renderItem={renderSeasonItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f8e9" },
  header: { 
    backgroundColor: "#4CAF50", 
    padding: 20, 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50
  },
  backButton: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  title: { fontSize: 20, fontWeight: "bold", color: "white", textAlign: 'center' },
  subtitle: { fontSize: 16, color: "#c8e6c9" },
  formContainer: { padding: 20 },
  inputGroup: { marginBottom: 20 },
  inputLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 8,
  },
  selector: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E0E0E0",
    elevation: 2,
  },
  selectorSelected: { borderColor: "#4CAF50" },
  selectorText: { fontSize: 16, color: "#999", flex: 1 },
  selectorTextSelected: { color: "#2E7D32", fontWeight: "600" },
  selectorArrow: { fontSize: 16, color: "#666" },
  textInput: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    elevation: 2,
  },
  generateButton: {
    backgroundColor: "#4CAF50",
    borderRadius: 25,
    padding: 18,
    alignItems: "center",
    elevation: 3,
    marginTop: 10,
  },
  generateButtonDisabled: { backgroundColor: "#ccc" },
  generateButtonText: { color: "white", fontSize: 18, fontWeight: "bold" },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "70%",
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#2E7D32" },
  modalClose: { fontSize: 24, color: "#666" },
  modalItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    marginBottom: 10,
  },
  modalItemIcon: { fontSize: 24, marginRight: 15 },
  modalItemText: { flex: 1 },
  modalItemName: { fontSize: 16, fontWeight: "bold", color: "#2E7D32" },
  modalItemDescription: { fontSize: 14, color: "#666", marginTop: 2 },

  // Advisory Result Styles
  advisoryContainer: { padding: 20 },
  summaryCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: { fontSize: 16, color: "#666" },
  summaryValue: { fontSize: 16, fontWeight: "600", color: "#2E7D32" },

  recommendationCard: {
    backgroundColor: "#E8F5E8",
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: "#4CAF50",
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 8,
  },
  recommendationDescription: { fontSize: 16, color: "#558B2F", lineHeight: 22 },

  stepsCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    marginBottom: 20,
  },
  stepsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 15,
  },
  stepItem: {
    flexDirection: "row",
    marginBottom: 12,
    alignItems: "flex-start",
  },
  stepNumber: {
    backgroundColor: "#4CAF50",
    color: "white",
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "bold",
    lineHeight: 24,
    marginRight: 12,
  },
  stepText: { fontSize: 15, color: "#666", flex: 1, lineHeight: 22 },

  metricsContainer: { flexDirection: "row", marginBottom: 20 },
  metricCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    elevation: 3,
    marginHorizontal: 5,
  },
  metricIcon: { fontSize: 32, marginBottom: 8 },
  metricLabel: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 5,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#2E7D32",
    textAlign: "center",
  },

  warningsCard: {
    backgroundColor: "#FFF3CD",
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: "#FFC107",
  },
  warningsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#856404",
    marginBottom: 10,
  },
  warningText: {
    fontSize: 14,
    color: "#856404",
    marginBottom: 5,
    lineHeight: 20,
  },

  actionButtons: { alignItems: "center" },
  newAdvisoryButton: {
    backgroundColor: "#4CAF50",
    borderRadius: 25,
    paddingHorizontal: 30,
    paddingVertical: 15,
    elevation: 3,
  },
  newAdvisoryText: { color: "white", fontSize: 16, fontWeight: "bold" },
});

export default CropAdvisoryScreen;
