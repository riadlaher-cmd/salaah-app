
import { useState, useEffect } from "react";
import HomeScreen from "@/components/HomeScreen";
import BottomNavigation from "@/components/BottomNavigation";
import Quran from "@/components/Quran";
import QiblaDirection from "@/components/QiblaDirection";
import Souk from "@/components/Souk";
import UserProfile from "@/components/UserProfile";
import AIMufti from "@/components/AIMufti";
import IslamicRadio from "@/components/IslamicRadio";
import StreamingHub from "@/components/StreamingHub";
import IslamicMatchmaking from "@/components/IslamicMatchmaking";
import BusinessHub from "@/components/BusinessHub";
import DonationHub from "@/components/DonationHub";
import ZakatTracker from "@/components/ZakatTracker";
import MosqueMessages from "@/components/MosqueMessages";
import IslamicEconomicIndicators from "@/components/IslamicEconomicIndicators";
import HalalTravel from "@/components/HalalTravel";
import HifzCorner from "@/components/HifzCorner";
import LearningHub from "@/components/LearningHub";
import LearnAboutIslam from "@/components/LearnAboutIslam";
import { MoonSighting } from "@/components/MoonSighting";
import EmergencyContacts from "@/components/EmergencyContacts";
import AidHub from "@/components/aid/AidHub";
import IbadahTracker from "@/components/ibadah/IbadahTracker";
import PageWrapper from "@/components/navigation/PageWrapper";
import ChatSearch from "@/components/chat-search/ChatSearch";

const Index = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [navigationHistory, setNavigationHistory] = useState<string[]>(['home']);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setNavigationHistory(prev => [...prev, tab]);
    console.log('Navigating to tab:', tab);
  };

  const handleBack = () => {
    if (navigationHistory.length > 1) {
      const newHistory = [...navigationHistory];
      newHistory.pop(); // Remove current page
      const previousTab = newHistory[newHistory.length - 1];
      setNavigationHistory(newHistory);
      setActiveTab(previousTab);
    } else {
      setActiveTab('home');
    }
  };

  useEffect(() => {
    const handleNavigateTab = (event: CustomEvent) => {
      handleTabChange(event.detail);
    };

    window.addEventListener('navigate-tab', handleNavigateTab as EventListener);
    return () => {
      window.removeEventListener('navigate-tab', handleNavigateTab as EventListener);
    };
  }, []);

  const renderActiveComponent = () => {
    const showBack = activeTab !== 'home';
    
    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigate={handleTabChange} />;
      case 'quran':
        return <PageWrapper title="Quran" onBack={handleBack} showBackButton={showBack}><Quran /></PageWrapper>;
      case 'qibla':
        return <PageWrapper title="Qibla Direction" onBack={handleBack} showBackButton={showBack}><QiblaDirection /></PageWrapper>;
      case 'souk':
        return <PageWrapper title="Souk Marketplace" onBack={handleBack} showBackButton={showBack}><Souk /></PageWrapper>;
      case 'messages':
        return <PageWrapper title="Mosque Messages" onBack={handleBack} showBackButton={showBack}><MosqueMessages /></PageWrapper>;
      case 'donate':
        return <PageWrapper title="Donations" onBack={handleBack} showBackButton={showBack}><DonationHub /></PageWrapper>;
      case 'zakat':
        return <PageWrapper title="Zakat Tracker" onBack={handleBack} showBackButton={showBack}><ZakatTracker /></PageWrapper>;
      case 'profile':
        return <PageWrapper title="Profile" onBack={handleBack} showBackButton={showBack}><UserProfile /></PageWrapper>;
      case 'mufti':
        return <PageWrapper title="AI Mufti" onBack={handleBack} showBackButton={showBack}><AIMufti /></PageWrapper>;
      case 'radio':
        return <PageWrapper title="Islamic Radio" onBack={handleBack} showBackButton={showBack}><IslamicRadio /></PageWrapper>;
      case 'live':
      case 'streaming':
        return <PageWrapper title="Live Streaming" onBack={handleBack} showBackButton={showBack}><StreamingHub /></PageWrapper>;
      case 'matchmaking':
        return <PageWrapper title="Matchmaking" onBack={handleBack} showBackButton={showBack}><IslamicMatchmaking /></PageWrapper>;
      case 'business':
        return <PageWrapper title="Business Hub" onBack={handleBack} showBackButton={showBack}><BusinessHub /></PageWrapper>;
      case 'economics':
        return <PageWrapper title="Economic Indicators" onBack={handleBack} showBackButton={showBack}><IslamicEconomicIndicators /></PageWrapper>;
      case 'travel':
        return <PageWrapper title="Halal Travel" onBack={handleBack} showBackButton={showBack}><HalalTravel /></PageWrapper>;
      case 'learning':
        return <PageWrapper title="Learning Hub" onBack={handleBack} showBackButton={showBack}><LearningHub /></PageWrapper>;
      case 'hifz':
        return <PageWrapper title="Hifz Corner" onBack={handleBack} showBackButton={showBack}><HifzCorner /></PageWrapper>;
      case 'moon-sighting':
        return <PageWrapper title="Moon Sighting" onBack={handleBack} showBackButton={showBack}><MoonSighting /></PageWrapper>;
      case 'dawah':
        return <PageWrapper title="Learn About Islam" onBack={handleBack} showBackButton={showBack}><LearnAboutIslam /></PageWrapper>;
      case 'emergency':
        return <PageWrapper title="Emergency Contacts" onBack={handleBack} showBackButton={showBack}><EmergencyContacts /></PageWrapper>;
      case 'aid':
        return <AidHub />;
      case 'ibadah':
        return <PageWrapper title="Ibadah Tracker" onBack={handleBack} showBackButton={showBack}><IbadahTracker /></PageWrapper>;
      default:
        return <HomeScreen onNavigate={handleTabChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderActiveComponent()}

      {/* Chat Search - Universal floating button */}
      <ChatSearch />

      {/* Bottom Navigation */}
      <BottomNavigation 
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </div>
  );
};

export default Index;
