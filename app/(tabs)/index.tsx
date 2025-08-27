import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type KeychainStyle = {
  name: string;
  price: string;
  emoji: string;
  color: string;
};

const { width } = Dimensions.get('window');

export default function KeychainHomepage() {
  const [selectedStyle, setSelectedStyle] = useState('classic');
  const [customerName, setCustomerName] = useState('');

  const keychainStyles: Record<string, KeychainStyle> = {
    classic: { name: 'Classic Engraved', price: '$12.99', emoji: '🔑', color: '#8B5CF6' },
    acrylic: { name: 'Colorful Acrylic', price: '$15.99', emoji: '✨', color: '#EC4899' },
    leather: { name: 'Premium Leather', price: '$19.99', emoji: '🎨', color: '#F59E0B' },
    metal: { name: 'Stainless Steel', price: '$24.99', emoji: '⚡', color: '#6B7280' }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.logo}>
              <Text style={styles.logoEmoji}>🔑</Text>
              <View>
                <Text style={styles.logoTitle}>KeyCraft Studio</Text>
                <Text style={styles.logoSubtitle}>Custom Name Keychains</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.cartButton}>
              <Ionicons name="cart-outline" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroEmoji}>🎯</Text>
          <Text style={styles.heroTitle}>Your Name, Your Style</Text>
          <Text style={styles.heroDescription}>
            Transform any name into a stunning, personalized keychain. Perfect for gifts, promotions, or treating yourself!
          </Text>
        </View>

        {/* Design Tool */}
        <View style={styles.designTool}>
          <View style={styles.designCard}>
            <Text style={styles.designTitle}>Design Your Keychain</Text>
            
            <TextInput
              style={styles.nameInput}
              placeholder="Enter your name..."
              value={customerName}
              onChangeText={setCustomerName}
              maxLength={12}
              textAlign="center"
            />

            <View style={styles.styleGrid}>
              {Object.entries(keychainStyles).map(([key, style]) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.styleCard,
                    selectedStyle === key && { 
                      ...styles.styleCardSelected, 
                      borderColor: style.color 
                    }
                  ]}
                  onPress={() => setSelectedStyle(key)}
                >
                  <Text style={styles.styleEmoji}>{style.emoji}</Text>
                  <Text style={styles.styleName}>{style.name}</Text>
                  <Text style={[styles.stylePrice, { color: style.color }]}>{style.price}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Preview */}
            <View style={styles.preview}>
              <View style={[styles.previewCard, { backgroundColor: keychainStyles[selectedStyle].color }]}>
                <Text style={styles.previewEmoji}>{keychainStyles[selectedStyle].emoji}</Text>
                <View style={styles.previewNameCard}>
                  <Text style={styles.previewName}>
                    {customerName.toUpperCase() || 'YOUR NAME'}
                  </Text>
                  <Text style={[styles.previewStyle, { color: keychainStyles[selectedStyle].color }]}>
                    {keychainStyles[selectedStyle].name}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={[styles.createButton, { backgroundColor: keychainStyles[selectedStyle].color }]}>
              <Text style={styles.createButtonText}>
                Create My Keychain • {keychainStyles[selectedStyle].price}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Features Section */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Why Choose KeyCraft Studio?</Text>
          
          <View style={styles.feature}>
            <View style={[styles.featureIcon, { backgroundColor: '#8B5CF6' }]}>
              <Ionicons name="flash" size={24} color="white" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Fast Turnaround</Text>
              <Text style={styles.featureDescription}>
                Get your custom keychain in 3-5 business days with our express production process.
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <View style={[styles.featureIcon, { backgroundColor: '#EC4899' }]}>
              <Ionicons name="star" size={24} color="white" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Premium Quality</Text>
              <Text style={styles.featureDescription}>
                Durable materials and precise craftsmanship ensure your keychain lasts for years.
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <View style={[styles.featureIcon, { backgroundColor: '#10B981' }]}>
              <Ionicons name="gift" size={24} color="white" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Perfect Gifts</Text>
              <Text style={styles.featureDescription}>
                Thoughtful, personalized gifts for birthdays, graduations, or any special occasion.
              </Text>
            </View>
          </View>
        </View>

        {/* Social Proof */}
        <View style={styles.socialProof}>
          <Text style={styles.sectionTitle}>Loved by Thousands</Text>
          
          <View style={styles.testimonial}>
            <View style={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <Ionicons key={i} name="star" size={16} color="#F59E0B" />
              ))}
            </View>
            <Text style={styles.testimonialText}>
              "Amazing quality! Got keychains for my whole team and everyone loved them."
            </Text>
            <Text style={styles.testimonialAuthor}>- Sarah M.</Text>
          </View>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Ionicons name="people" size={24} color="#8B5CF6" />
              <Text style={styles.statNumber}>5,000+</Text>
              <Text style={styles.statLabel}>Happy Customers</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="star" size={24} color="#F59E0B" />
              <Text style={styles.statNumber}>4.9/5</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Ready to Create Your Keychain?</Text>
          <Text style={styles.ctaDescription}>
            Join thousands of satisfied customers who've made their keys special with our custom keychains.
          </Text>
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Start Designing Now</Text>
          </TouchableOpacity>
          <Text style={styles.ctaSubtext}>Free shipping on orders over $25</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoEmoji: {
    fontSize: 30,
    marginRight: 10,
  },
  logoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  logoSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  cartButton: {
    backgroundColor: '#8B5CF6',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  heroEmoji: {
    fontSize: 60,
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 15,
  },
  heroDescription: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6B7280',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  designTool: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  designCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  designTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#1F2937',
  },
  nameInput: {
    backgroundColor: '#F9FAFB',
    padding: 15,
    borderRadius: 12,
    fontSize: 18,
    fontWeight: '600',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    marginBottom: 20,
  },
  styleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  styleCard: {
    width: (width - 80) / 2,
    backgroundColor: '#F9FAFB',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  styleCardSelected: {
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
  },
  styleEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  styleName: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
    color: '#374151',
  },
  stylePrice: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  preview: {
    alignItems: 'center',
    marginBottom: 25,
  },
  previewCard: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    minWidth: 150,
  },
  previewEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  previewNameCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  previewName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  previewStyle: {
    fontSize: 10,
  },
  createButton: {
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#1F2937',
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#1F2937',
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  socialProof: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  testimonial: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  stars: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  testimonialText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#374151',
    marginBottom: 10,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  testimonialAuthor: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8B5CF6',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  ctaSection: {
    backgroundColor: '#8B5CF6',
    padding: 30,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 30,
    borderRadius: 20,
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 15,
  },
  ctaDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  ctaButton: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 10,
  },
  ctaButtonText: {
    color: '#8B5CF6',
    fontSize: 16,
    fontWeight: 'bold',
  },
  ctaSubtext: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
});