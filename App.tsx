
import React, { useState, useEffect } from 'react';
import IndustrialTrainings from './University/Industrial-Trainings/stm32f4-industry';
import About from './About';
import Contact from './Contact';
import Stm32f4IotWorkshop from './University/IOT-Workshops/baremetal/stm32f4-iot';
import Qcc74xIotWorkshop from './University/IOT-Workshops/baremetal/qcc74x-iot';
import FrdmMcxa344IotWorkshop from './University/IOT-Workshops/baremetal/frdm-mcxa344-iot';
import RtosStm32f4Workshop from './University/IOT-Workshops/RTOS/rtos-stm32f4';
import RtosQcc74xWorkshop from './University/IOT-Workshops/RTOS/rtos-qcc74x';
import RtosFrdmMcxa344Workshop from './University/IOT-Workshops/RTOS/rtos-frdm-mcxa344';
import LinuxImx6ullWorkshop from './University/IOT-Workshops/embeddedlinux/linux-imx6ull';
import LinuxStm32mp2Workshop from './University/IOT-Workshops/embeddedlinux/linux-stm32mp2';
import LinuxQrb5165Workshop from './University/IOT-Workshops/embeddedlinux/linux-qrb5165';
import Ojt from './University/OJT/Ojt';
import Internship from './University/Internships/Internship';
import { Page, NavProps } from './types';
import EmbeddedSystemsTraining from './University/OJT/EmbeddedSystemsTraining';
import EmbeddedLinuxTraining from './University/OJT/EmbeddedLinuxTraining';
import ArmCortexMInternship from './University/Internships/arm-cortex-m-internship';
import RtosInternship from './University/Internships/rtos-internship';
import EmbeddedLinuxInternship from './University/Internships/embedded-linux-internship';
import AiotInternship from './University/Internships/aiot-internship';
import EmbeddedAiInternship from './University/Internships/embedded-ai-internship';
import IndustrialWorkshopDetails from './University/Industrial-Trainings/stm32f4-industry-details';
import RtosAdvancedWorkshop from './University/Industrial-Trainings/rtos-advanced';
import Products from './Products/Products';
import AdvancedLinuxTraining from './University/Industrial-Trainings/advanced-linux-training';
import Blogs from './Blogs';
import LinuxIndustrialWorkshop from './University/Industrial-Trainings/linux-industrial';
import University from './University/University';
import FinalYearProject from './University/FinalYearProject';

const App: React.FC = () => {
  // Helper to extract page from hash
  const getPageFromHash = (): Page => {
    const hash = window.location.hash.substring(1); // Remove '#'
    // If hash is empty, default to 'university'
    return hash ? (hash as Page) : 'university';
  };

  const [page, setPage] = useState<Page>(getPageFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getPageFromHash());
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);
  
  const navigate = (targetPage: Page) => {
    // Updating the hash triggers the hashchange event, which updates the state
    window.location.hash = targetPage;
  };

  const navProps: NavProps = {
    onNavigateToIndustrialWorkshop: () => navigate('industrial-workshop'),
    onNavigateToIndustrialWorkshopDetails: () => navigate('industrial-workshop-details'),
    onNavigateToAbout: () => navigate('about'),
    onNavigateToContact: () => navigate('contact'),
    onNavigateToProducts: () => navigate('products'),
    onNavigateToMcuIotWorkshop: () => navigate('mcu-iot-workshop'),
    onNavigateToQcc74xWorkshop: () => navigate('qcc74x-iot-workshop'),
    onNavigateToFrdmMcxa344Workshop: () => navigate('frdm-mcxa344-iot-workshop'),
    onNavigateToRtosStm32f4Workshop: () => navigate('rtos-stm32f4-workshop'),
    onNavigateToRtosQcc74xWorkshop: () => navigate('rtos-qcc74x-workshop'),
    onNavigateToRtosFrdmMcxa344Workshop: () => navigate('rtos-frdm-mcxa344-workshop'),
    onNavigateToLinuxImx6ullWorkshop: () => navigate('linux-imx6ull-workshop'),
    onNavigateToLinuxStm32mp2Workshop: () => navigate('linux-stm32mp2-workshop'),
    onNavigateToOjt: () => navigate('ojt'),
    onNavigateToInternship: () => navigate('internship'),
    onNavigateToOjtEmbeddedSystems: () => navigate('ojt-embedded-systems'),
    onNavigateToOjtEmbeddedLinux: () => navigate('ojt-embedded-linux'),
    onNavigateToArmCortexMInternship: () => navigate('arm-cortex-m-internship'),
    onNavigateToRtosInternship: () => navigate('rtos-internship'),
    onNavigateToEmbeddedLinuxInternship: () => navigate('embedded-linux-internship'),
    onNavigateToAiotInternship: () => navigate('aiot-internship'),
    onNavigateToEmbeddedAiInternship: () => navigate('embedded-ai-internship'),
    onNavigateToRtosAdvancedWorkshop: () => navigate('rtos-advanced-workshop'),
    onNavigateToLinuxQrb5165Workshop: () => navigate('linux-qrb5165-workshop'),
    onNavigateToAdvancedLinuxTraining: () => navigate('advanced-linux-training'),
    onNavigateToUniversity: () => navigate('university'),
    onNavigateToLinuxIndustrialWorkshop: () => navigate('linux-industrial-workshop'),
    onNavigateToBlogs: () => navigate('blogs'),
    onNavigateToFinalYearProject: () => navigate('final-year-project'),
  };

  switch (page) {
    case 'university':
        return <University {...navProps} />;
    case 'industrial-workshop':
        return <IndustrialTrainings {...navProps} />;
    case 'industrial-workshop-details':
        return <IndustrialWorkshopDetails {...navProps} />;
    case 'mcu-iot-workshop':
        return <Stm32f4IotWorkshop {...navProps} />;
    case 'qcc74x-iot-workshop':
        return <Qcc74xIotWorkshop {...navProps} />;
    case 'frdm-mcxa344-iot-workshop':
        return <FrdmMcxa344IotWorkshop {...navProps} />;
    case 'rtos-stm32f4-workshop':
        return <RtosStm32f4Workshop {...navProps} />;
    case 'rtos-qcc74x-workshop':
        return <RtosQcc74xWorkshop {...navProps} />;
    case 'rtos-frdm-mcxa344-workshop':
        return <RtosFrdmMcxa344Workshop {...navProps} />;
    case 'linux-imx6ull-workshop':
        return <LinuxImx6ullWorkshop {...navProps} />;
    case 'linux-stm32mp2-workshop':
        return <LinuxStm32mp2Workshop {...navProps} />;
    case 'linux-qrb5165-workshop':
        return <LinuxQrb5165Workshop {...navProps} />;
    case 'rtos-advanced-workshop':
        return <RtosAdvancedWorkshop {...navProps} />;
    case 'about':
        return <About {...navProps} />;
    case 'contact':
        return <Contact {...navProps} />;
    case 'products':
        return <Products {...navProps} />;
    case 'ojt':
        return <Ojt {...navProps} />;
    case 'internship':
        return <Internship {...navProps} />;
    case 'ojt-embedded-systems':
        return <EmbeddedSystemsTraining {...navProps} />;
    case 'ojt-embedded-linux':
        return <EmbeddedLinuxTraining {...navProps} />;
    case 'arm-cortex-m-internship':
        return <ArmCortexMInternship {...navProps} />;
    case 'rtos-internship':
        return <RtosInternship {...navProps} />;
    case 'embedded-linux-internship':
        return <EmbeddedLinuxInternship {...navProps} />;
    case 'aiot-internship':
        return <AiotInternship {...navProps} />;
    case 'embedded-ai-internship':
        return <EmbeddedAiInternship {...navProps} />;
    case 'advanced-linux-training':
        return <AdvancedLinuxTraining {...navProps} />;
    case 'linux-industrial-workshop':
        return <LinuxIndustrialWorkshop {...navProps} />;
    case 'blogs':
        return <Blogs {...navProps} />;
    case 'final-year-project':
        return <FinalYearProject {...navProps} />;
    default:
        // Fallback to University if the hash is invalid
        return <University {...navProps} />;
  }
};

export default App;
