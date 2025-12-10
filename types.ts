
export type Page = 'industrial-workshop' | 'about' | 'contact' | 'mcu-iot-workshop' | 'qcc74x-iot-workshop' | 'frdm-mcxa344-iot-workshop' | 'rtos-stm32f4-workshop' | 'rtos-qcc74x-workshop' | 'rtos-frdm-mcxa344-workshop' | 'linux-imx6ull-workshop' | 'linux-stm32mp2-workshop' | 'ojt' | 'internship' | 'ojt-embedded-systems' | 'ojt-embedded-linux' | 'arm-cortex-m-internship' | 'rtos-internship' | 'embedded-linux-internship' | 'aiot-internship' | 'embedded-ai-internship' | 'industrial-workshop-details' | 'rtos-advanced-workshop' | 'linux-qrb5165-workshop' | 'products' | 'advanced-linux-training' | 'linux-industrial-workshop' | 'blogs' | 'university' | 'final-year-project';

export interface NavProps {
    onNavigateToIndustrialWorkshop: () => void;
    onNavigateToIndustrialWorkshopDetails: () => void;
    onNavigateToAbout: () => void;
    onNavigateToContact: () => void;
    onNavigateToMcuIotWorkshop: () => void;
    onNavigateToQcc74xWorkshop: () => void;
    onNavigateToFrdmMcxa344Workshop: () => void;
    onNavigateToRtosStm32f4Workshop: () => void;
    onNavigateToRtosQcc74xWorkshop: () => void;
    onNavigateToRtosFrdmMcxa344Workshop: () => void;
    onNavigateToLinuxImx6ullWorkshop: () => void;
    onNavigateToLinuxStm32mp2Workshop: () => void;
    onNavigateToOjt: () => void;
    onNavigateToInternship: () => void;
    onNavigateToOjtEmbeddedSystems: () => void;
    onNavigateToOjtEmbeddedLinux: () => void;
    onNavigateToArmCortexMInternship: () => void;
    onNavigateToRtosInternship: () => void;
    onNavigateToEmbeddedLinuxInternship: () => void;
    onNavigateToAiotInternship: () => void;
    onNavigateToEmbeddedAiInternship: () => void;
    onNavigateToRtosAdvancedWorkshop: () => void;
    onNavigateToLinuxQrb5165Workshop: () => void;
    onNavigateToProducts: () => void;
    onNavigateToAdvancedLinuxTraining: () => void;
    onNavigateToUniversity: () => void;
    onNavigateToLinuxIndustrialWorkshop: () => void;
    onNavigateToBlogs: () => void;
    onNavigateToFinalYearProject: () => void;
}