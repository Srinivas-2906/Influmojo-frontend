// Indian States and Cities Data
interface CityData {
  city: string;
  state: string;
  isCapital: boolean;
}

// Comprehensive list of Indian cities with their states
const statesCitiesData: CityData[] = [
  // Maharashtra
  { city: 'Mumbai', state: 'Maharashtra', isCapital: false },
  { city: 'Pune', state: 'Maharashtra', isCapital: false },
  { city: 'Nagpur', state: 'Maharashtra', isCapital: false },
  { city: 'Thane', state: 'Maharashtra', isCapital: false },
  { city: 'Nashik', state: 'Maharashtra', isCapital: false },
  { city: 'Aurangabad', state: 'Maharashtra', isCapital: false },
  { city: 'Solapur', state: 'Maharashtra', isCapital: false },
  { city: 'Kolhapur', state: 'Maharashtra', isCapital: false },
  { city: 'Nanded', state: 'Maharashtra', isCapital: false },
  { city: 'Amravati', state: 'Maharashtra', isCapital: false },
  { city: 'Akola', state: 'Maharashtra', isCapital: false },
  { city: 'Jalgaon', state: 'Maharashtra', isCapital: false },
  { city: 'Latur', state: 'Maharashtra', isCapital: false },
  { city: 'Dhule', state: 'Maharashtra', isCapital: false },
  { city: 'Ahmednagar', state: 'Maharashtra', isCapital: false },
  { city: 'Satara', state: 'Maharashtra', isCapital: false },
  { city: 'Bijapur', state: 'Maharashtra', isCapital: false },
  { city: 'Chandrapur', state: 'Maharashtra', isCapital: false },
  { city: 'Junagadh', state: 'Maharashtra', isCapital: false },
  { city: 'Parbhani', state: 'Maharashtra', isCapital: false },
  { city: 'Tumkur', state: 'Maharashtra', isCapital: false },
  { city: 'Bhusawal', state: 'Maharashtra', isCapital: false },
  { city: 'Vasai-Virar', state: 'Maharashtra', isCapital: false },
  { city: 'Kalyan-Dombivali', state: 'Maharashtra', isCapital: false },
  { city: 'Pimpri-Chinchwad', state: 'Maharashtra', isCapital: false },
  { city: 'Ambernath', state: 'Maharashtra', isCapital: false },
  { city: 'Vasai da Gama', state: 'Maharashtra', isCapital: false },
  { city: 'Vapi', state: 'Maharashtra', isCapital: false },

  // Delhi
  { city: 'Delhi', state: 'Delhi', isCapital: true },
  { city: 'New Delhi', state: 'Delhi', isCapital: true },

  // Karnataka
  { city: 'Bangalore', state: 'Karnataka', isCapital: true },
  { city: 'Mysore', state: 'Karnataka', isCapital: false },
  { city: 'Belgaum', state: 'Karnataka', isCapital: false },
  { city: 'Tiruchirappalli', state: 'Karnataka', isCapital: false },
  { city: 'Shivamogga', state: 'Karnataka', isCapital: false },
  { city: 'Bijapur', state: 'Karnataka', isCapital: false },
  { city: 'Hassan', state: 'Karnataka', isCapital: false },

  // Telangana
  { city: 'Hyderabad', state: 'Telangana', isCapital: true },
  { city: 'Warangal', state: 'Telangana', isCapital: false },
  { city: 'Nizamabad', state: 'Telangana', isCapital: false },
  { city: 'Karimnagar', state: 'Telangana', isCapital: false },
  { city: 'Secunderabad', state: 'Telangana', isCapital: false },

  // Tamil Nadu
  { city: 'Chennai', state: 'Tamil Nadu', isCapital: true },
  { city: 'Madurai', state: 'Tamil Nadu', isCapital: false },
  { city: 'Salem', state: 'Tamil Nadu', isCapital: false },
  { city: 'Tirunelveli', state: 'Tamil Nadu', isCapital: false },
  { city: 'Erode', state: 'Tamil Nadu', isCapital: false },
  { city: 'Coimbatore', state: 'Tamil Nadu', isCapital: false },
  { city: 'Tirupur', state: 'Tamil Nadu', isCapital: false },
  { city: 'Vellore', state: 'Tamil Nadu', isCapital: false },
  { city: 'Thanjavur', state: 'Tamil Nadu', isCapital: false },
  { city: 'Pudukkottai', state: 'Tamil Nadu', isCapital: false },
  { city: 'Nagercoil', state: 'Tamil Nadu', isCapital: false },
  { city: 'Kozhikode', state: 'Tamil Nadu', isCapital: false },
  { city: 'Thrissur', state: 'Tamil Nadu', isCapital: false },
  { city: 'Kollam', state: 'Tamil Nadu', isCapital: false },

  // West Bengal
  { city: 'Kolkata', state: 'West Bengal', isCapital: true },
  { city: 'Howrah', state: 'West Bengal', isCapital: false },
  { city: 'Durgapur', state: 'West Bengal', isCapital: false },
  { city: 'Asansol', state: 'West Bengal', isCapital: false },
  { city: 'Siliguri', state: 'West Bengal', isCapital: false },
  { city: 'Bardhaman', state: 'West Bengal', isCapital: false },
  { city: 'Kulti', state: 'West Bengal', isCapital: false },
  { city: 'Baidyabati', state: 'West Bengal', isCapital: false },

  // Gujarat
  { city: 'Ahmedabad', state: 'Gujarat', isCapital: false },
  { city: 'Surat', state: 'Gujarat', isCapital: false },
  { city: 'Vadodara', state: 'Gujarat', isCapital: false },
  { city: 'Rajkot', state: 'Gujarat', isCapital: false },
  { city: 'Bhavnagar', state: 'Gujarat', isCapital: false },
  { city: 'Jamnagar', state: 'Gujarat', isCapital: false },
  { city: 'Junagadh', state: 'Gujarat', isCapital: false },

  // Rajasthan
  { city: 'Jaipur', state: 'Rajasthan', isCapital: true },
  { city: 'Jodhpur', state: 'Rajasthan', isCapital: false },
  { city: 'Kota', state: 'Rajasthan', isCapital: false },
  { city: 'Bikaner', state: 'Rajasthan', isCapital: false },
  { city: 'Ajmer', state: 'Rajasthan', isCapital: false },
  { city: 'Udaipur', state: 'Rajasthan', isCapital: false },
  { city: 'Bhilwara', state: 'Rajasthan', isCapital: false },
  { city: 'Alwar', state: 'Rajasthan', isCapital: false },
  { city: 'Bharatpur', state: 'Rajasthan', isCapital: false },
  { city: 'Pali', state: 'Rajasthan', isCapital: false },
  { city: 'Shivpuri', state: 'Rajasthan', isCapital: false },
  { city: 'Ratlam', state: 'Rajasthan', isCapital: false },
  { city: 'Dewas', state: 'Rajasthan', isCapital: false },

  // Uttar Pradesh
  { city: 'Lucknow', state: 'Uttar Pradesh', isCapital: true },
  { city: 'Kanpur', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Ghaziabad', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Agra', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Faridabad', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Meerut', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Varanasi', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Allahabad', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Gorakhpur', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Saharanpur', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Bareilly', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Moradabad', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Aligarh', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Jhansi', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Mathura', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Etawah', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Hapur', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Arrah', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Anantapur', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Begusarai', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Chhapra', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Muzaffarnagar', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Muzaffarpur', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Bihar Sharif', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Panipat', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Darbhanga', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Sonipat', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Farrukhabad', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Hajipur', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Sasaram', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Mirzapur', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Proddatur', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Bettiah', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Purulia', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Adra', state: 'Uttar Pradesh', isCapital: false },
  { city: 'Bahraich', state: 'Uttar Pradesh', isCapital: false },

  // Madhya Pradesh
  { city: 'Bhopal', state: 'Madhya Pradesh', isCapital: true },
  { city: 'Indore', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Jabalpur', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Gwalior', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Ujjain', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Sagar', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Durg', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Raigarh', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Bhilai', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Korba', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Bilaspur', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Satna', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Chandrapur', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Brahmapur', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Vizianagaram', state: 'Madhya Pradesh', isCapital: false },
  { city: 'Machilipatnam', state: 'Madhya Pradesh', isCapital: false },

  // Andhra Pradesh
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', isCapital: false },
  { city: 'Vijayawada', state: 'Andhra Pradesh', isCapital: false },
  { city: 'Guntur', state: 'Andhra Pradesh', isCapital: false },
  { city: 'Nellore', state: 'Andhra Pradesh', isCapital: false },
  { city: 'Kakinada', state: 'Andhra Pradesh', isCapital: false },
  { city: 'Kurnool', state: 'Andhra Pradesh', isCapital: false },
  { city: 'Kadapa', state: 'Andhra Pradesh', isCapital: false },
  { city: 'Vijayanagaram', state: 'Andhra Pradesh', isCapital: false },
  { city: 'Tirupati', state: 'Andhra Pradesh', isCapital: false },
  { city: 'Anantapur', state: 'Andhra Pradesh', isCapital: false },

  // Bihar
  { city: 'Patna', state: 'Bihar', isCapital: true },
  { city: 'Dhanbad', state: 'Bihar', isCapital: false },
  { city: 'Ranchi', state: 'Bihar', isCapital: false },
  { city: 'Gaya', state: 'Bihar', isCapital: false },
  { city: 'Bhagalpur', state: 'Bihar', isCapital: false },
  { city: 'Muzaffarpur', state: 'Bihar', isCapital: false },
  { city: 'Bihar Sharif', state: 'Bihar', isCapital: false },
  { city: 'Darbhanga', state: 'Bihar', isCapital: false },
  { city: 'Hajipur', state: 'Bihar', isCapital: false },
  { city: 'Sasaram', state: 'Bihar', isCapital: false },
  { city: 'Bettiah', state: 'Bihar', isCapital: false },
  { city: 'Chhapra', state: 'Bihar', isCapital: false },

  // Punjab
  { city: 'Ludhiana', state: 'Punjab', isCapital: false },
  { city: 'Amritsar', state: 'Punjab', isCapital: false },
  { city: 'Jalandhar', state: 'Punjab', isCapital: false },
  { city: 'Patiala', state: 'Punjab', isCapital: false },
  { city: 'Bathinda', state: 'Punjab', isCapital: false },
  { city: 'Karnal', state: 'Punjab', isCapital: false },
  { city: 'Rohtak', state: 'Punjab', isCapital: false },
  { city: 'Hisar', state: 'Punjab', isCapital: false },
  { city: 'Panipat', state: 'Punjab', isCapital: false },
  { city: 'Sonipat', state: 'Punjab', isCapital: false },
  { city: 'Farrukhabad', state: 'Punjab', isCapital: false },
  { city: 'Faridabad', state: 'Punjab', isCapital: false },
  { city: 'Gurgaon', state: 'Punjab', isCapital: false },
  { city: 'Noida', state: 'Punjab', isCapital: false },

  // Haryana
  { city: 'Chandigarh', state: 'Haryana', isCapital: true },
  { city: 'Gurgaon', state: 'Haryana', isCapital: false },
  { city: 'Faridabad', state: 'Haryana', isCapital: false },
  { city: 'Rohtak', state: 'Haryana', isCapital: false },
  { city: 'Hisar', state: 'Haryana', isCapital: false },
  { city: 'Karnal', state: 'Haryana', isCapital: false },
  { city: 'Panipat', state: 'Haryana', isCapital: false },
  { city: 'Sonipat', state: 'Haryana', isCapital: false },

  // Kerala
  { city: 'Kochi', state: 'Kerala', isCapital: false },
  { city: 'Thrissur', state: 'Kerala', isCapital: false },
  { city: 'Kollam', state: 'Kerala', isCapital: false },
  { city: 'Kozhikode', state: 'Kerala', isCapital: false },
  { city: 'Thiruvananthapuram', state: 'Kerala', isCapital: true },

  // Assam
  { city: 'Guwahati', state: 'Assam', isCapital: false },
  { city: 'Silchar', state: 'Assam', isCapital: false },

  // Odisha
  { city: 'Bhubaneswar', state: 'Odisha', isCapital: true },
  { city: 'Cuttack', state: 'Odisha', isCapital: false },
  { city: 'Rourkela', state: 'Odisha', isCapital: false },
  { city: 'Brahmapur', state: 'Odisha', isCapital: false },

  // Jharkhand
  { city: 'Jamshedpur', state: 'Jharkhand', isCapital: false },
  { city: 'Bokaro', state: 'Jharkhand', isCapital: false },
  { city: 'Dhanbad', state: 'Jharkhand', isCapital: false },
  { city: 'Ranchi', state: 'Jharkhand', isCapital: true },

  // Chhattisgarh
  { city: 'Raipur', state: 'Chhattisgarh', isCapital: true },
  { city: 'Bhilai', state: 'Chhattisgarh', isCapital: false },
  { city: 'Bilaspur', state: 'Chhattisgarh', isCapital: false },
  { city: 'Korba', state: 'Chhattisgarh', isCapital: false },
  { city: 'Raigarh', state: 'Chhattisgarh', isCapital: false },

  // Uttarakhand
  { city: 'Dehradun', state: 'Uttarakhand', isCapital: true },
  { city: 'Haridwar', state: 'Uttarakhand', isCapital: false },
  { city: 'Hardwar', state: 'Uttarakhand', isCapital: false },

  // Himachal Pradesh
  { city: 'Shimla', state: 'Himachal Pradesh', isCapital: true },

  // Jammu and Kashmir
  { city: 'Srinagar', state: 'Jammu and Kashmir', isCapital: true },
  { city: 'Jammu', state: 'Jammu and Kashmir', isCapital: false },

  // Manipur
  { city: 'Imphal', state: 'Manipur', isCapital: true },

  // Mizoram
  { city: 'Aizawl', state: 'Mizoram', isCapital: true },

  // Tripura
  { city: 'Agartala', state: 'Tripura', isCapital: true },

  // Goa
  { city: 'Vasco da Gama', state: 'Goa', isCapital: false },

  // Sikkim
  { city: 'Gangtok', state: 'Sikkim', isCapital: true },

  // Arunachal Pradesh
  { city: 'Itanagar', state: 'Arunachal Pradesh', isCapital: true },

  // Nagaland
  { city: 'Kohima', state: 'Nagaland', isCapital: true },

  // Meghalaya
  { city: 'Shillong', state: 'Meghalaya', isCapital: true },
];

// Utility functions
export const getAllStates = (): string[] => {
  const states = statesCitiesData.map(item => item.state);
  return [...new Set(states)].sort();
};

export const getAllCities = (): string[] => {
  return statesCitiesData.map(item => item.city).sort();
};

export const getCitiesForState = (state: string): string[] => {
  return statesCitiesData
    .filter(item => item.state === state)
    .map(item => item.city)
    .sort();
};

export const getStateForCity = (city: string): string[] => {
  return statesCitiesData
    .filter(item => item.city === city)
    .map(item => item.state);
};

export const getAllCapitals = (): { city: string; state: string }[] => {
  return statesCitiesData
    .filter(item => item.isCapital)
    .map(item => ({ city: item.city, state: item.state }))
    .sort((a, b) => a.city.localeCompare(b.city));
};

export const getCapitalOf = (state: string): string[] => {
  return statesCitiesData
    .filter(item => item.state === state && item.isCapital)
    .map(item => item.city);
};

// Main export object matching the CDN structure
export const indianStatesCities = {
  allStates: getAllStates,
  allCities: getAllCities,
  allCapitals: getAllCapitals,
  citiesForState: getCitiesForState,
  stateForCity: getStateForCity,
  capitalOf: getCapitalOf,
};

export default indianStatesCities;
