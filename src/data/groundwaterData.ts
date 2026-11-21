// AUTHENTIC OFFICIAL DATASET: Central Ground Water Board (CGWB) & India Meteorological Department (IMD)
// Source: CGWB National Observation Well Network & IMD District Monthly Meteorological Bulletins (Karnataka)
// Study Period: 2005 - 2010 (All Monitored Districts of Karnataka)

export interface ObservationWell {
  id: string;
  name: string;
  location: string;
  depthTotalMeters: number;
  aquiferType: string;
  latitude: number;
  longitude: number;
  records: { date: string; waterLevelDepthM: number; rainfallMm: number }[];
}

export interface RechargeStructure {
  id: string;
  name: string;
  type: 'Percolation Tank' | 'Check Dam' | 'Recharge Shaft' | 'Injection Well';
  location: string;
  installationYear: number;
  latitude: number;
  longitude: number;
  capacityM3: number;
}

export const STUDY_LOCATIONS = [
  "All Districts",
  "Bagalkot District",
  "Bangalore District",
  "Bangalore Rural District",
  "Belgaum District",
  "Bellary District",
  "Bidar District",
  "Bijapur District",
  "Chamrajnagar District",
  "Chikkaballapura District",
  "Chikmagalur District",
  "Chitradurga District",
  "Dakshina Kannada District",
  "Davanagere District",
  "Dharwad District",
  "Gadag District",
  "Gulbarga District",
  "Hassan District",
  "Haveri District",
  "Kodagu District",
  "Kolar District",
  "Koppal District",
  "Mandya District",
  "Mysore District",
  "Raichur District",
  "Ramanagara District",
  "Shimoga District",
  "Tumkur District",
  "Udupi District",
  "Uttara Kannada District",
  "Yadgir District"
] as const;

export const OFFICIAL_WELLS: ObservationWell[] = [
  {
    "id": "W21196",
    "name": "Well W21196 (Bagalkot)",
    "location": "Bagalkot District",
    "depthTotalMeters": 7.0,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 16.1625,
    "longitude": 75.3681,
    "records": [
      {
        "date": "2007-05",
        "waterLevelDepthM": 5.33,
        "rainfallMm": 52.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 5.35,
        "rainfallMm": 108.7
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 4.31,
        "rainfallMm": 4.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 5.0,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 4.4,
        "rainfallMm": 37.5
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 5.0,
        "rainfallMm": 60.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 2.8,
        "rainfallMm": 27.2
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 4.45,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.25,
        "rainfallMm": 28.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 4.3,
        "rainfallMm": 13.4
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 3.5,
        "rainfallMm": 57.4
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 3.1,
        "rainfallMm": 149.3
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 0.8,
        "rainfallMm": 83.2
      }
    ]
  },
  {
    "id": "W05482",
    "name": "Well W05482 (Bagalkot)",
    "location": "Bagalkot District",
    "depthTotalMeters": 12.2,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 16.05,
    "longitude": 75.7875,
    "records": [
      {
        "date": "2005-08",
        "waterLevelDepthM": 9.36,
        "rainfallMm": 71.1
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 8.8,
        "rainfallMm": 0.1
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 8.54,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 8.78,
        "rainfallMm": 85.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 8.33,
        "rainfallMm": 22.4
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 6.84,
        "rainfallMm": 13.9
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 9.08,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 9.14,
        "rainfallMm": 52.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 6.11,
        "rainfallMm": 108.7
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 4.45,
        "rainfallMm": 4.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 7.32,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 8.78,
        "rainfallMm": 37.5
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 7.19,
        "rainfallMm": 60.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 3.77,
        "rainfallMm": 27.2
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 4.88,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 8.88,
        "rainfallMm": 66.3
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 6.88,
        "rainfallMm": 28.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 4.28,
        "rainfallMm": 13.4
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 7.18,
        "rainfallMm": 57.4
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 6.38,
        "rainfallMm": 149.3
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 6.08,
        "rainfallMm": 83.2
      }
    ]
  },
  {
    "id": "W06424",
    "name": "Well W06424 (Bangalore)",
    "location": "Bangalore District",
    "depthTotalMeters": 48.5,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 12.8583,
    "longitude": 77.7833,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 31.0,
        "rainfallMm": 1.6
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 32.07,
        "rainfallMm": 194.0
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 29.12,
        "rainfallMm": 56.5
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 29.29,
        "rainfallMm": 0.3
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 22.22,
        "rainfallMm": 133.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 29.07,
        "rainfallMm": 44.2
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 30.04,
        "rainfallMm": 48.0
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 26.17,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 33.55,
        "rainfallMm": 21.1
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 26.22,
        "rainfallMm": 0.1
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 37.3,
        "rainfallMm": 87.1
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 36.54,
        "rainfallMm": 247.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 27.86,
        "rainfallMm": 47.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 32.37,
        "rainfallMm": 0.1
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 32.29,
        "rainfallMm": 123.8
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 31.95,
        "rainfallMm": 162.2
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 28.44,
        "rainfallMm": 66.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 29.9,
        "rainfallMm": 5.4
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 30.67,
        "rainfallMm": 123.9
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 32.64,
        "rainfallMm": 121.1
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 30.77,
        "rainfallMm": 166.8
      }
    ]
  },
  {
    "id": "W05727",
    "name": "Well W05727 (Bangalore)",
    "location": "Bangalore District",
    "depthTotalMeters": 28.7,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 13.0417,
    "longitude": 77.575,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 21.87,
        "rainfallMm": 1.6
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 6.5,
        "rainfallMm": 115.7
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 15.95,
        "rainfallMm": 194.0
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 9.45,
        "rainfallMm": 56.5
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 14.9,
        "rainfallMm": 0.3
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 9.45,
        "rainfallMm": 133.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 13.71,
        "rainfallMm": 44.2
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 14.21,
        "rainfallMm": 48.0
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 7.67,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 20.7,
        "rainfallMm": 146.5
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 15.89,
        "rainfallMm": 21.1
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 16.7,
        "rainfallMm": 0.1
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 22.04,
        "rainfallMm": 87.1
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 5.8,
        "rainfallMm": 247.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 11.63,
        "rainfallMm": 47.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 16.14,
        "rainfallMm": 0.1
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 18.7,
        "rainfallMm": 123.8
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 17.96,
        "rainfallMm": 162.2
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 13.78,
        "rainfallMm": 66.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 11.55,
        "rainfallMm": 5.4
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 18.68,
        "rainfallMm": 123.9
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 16.02,
        "rainfallMm": 121.1
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 12.02,
        "rainfallMm": 166.8
      }
    ]
  },
  {
    "id": "W06421",
    "name": "Well W06421 (Bangalore Rural)",
    "location": "Bangalore Rural District",
    "depthTotalMeters": 28.1,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 13.0625,
    "longitude": 77.3458,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 18.58,
        "rainfallMm": 0.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 14.91,
        "rainfallMm": 122.9
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 17.24,
        "rainfallMm": 163.5
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 9.35,
        "rainfallMm": 97.4
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 12.42,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 16.03,
        "rainfallMm": 72.5
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 18.23,
        "rainfallMm": 31.1
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 19.73,
        "rainfallMm": 79.7
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 10.38,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 20.8,
        "rainfallMm": 133.6
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 12.87,
        "rainfallMm": 18.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 21.6,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 14.71,
        "rainfallMm": 100.7
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 10.76,
        "rainfallMm": 223.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 10.06,
        "rainfallMm": 25.2
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 13.68,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 15.15,
        "rainfallMm": 92.4
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 13.12,
        "rainfallMm": 101.5
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 12.13,
        "rainfallMm": 31.3
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 12.58,
        "rainfallMm": 0.0
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 17.79,
        "rainfallMm": 114.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 12.5,
        "rainfallMm": 148.4
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 9.89,
        "rainfallMm": 149.1
      }
    ]
  },
  {
    "id": "W05488",
    "name": "Well W05488 (Bangalore Rural)",
    "location": "Bangalore Rural District",
    "depthTotalMeters": 29.5,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 13.25,
    "longitude": 77.725,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 20.1,
        "rainfallMm": 0.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 20.62,
        "rainfallMm": 122.9
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 21.46,
        "rainfallMm": 163.5
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 20.85,
        "rainfallMm": 97.4
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 20.77,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 21.2,
        "rainfallMm": 72.5
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 21.2,
        "rainfallMm": 31.1
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 21.35,
        "rainfallMm": 79.7
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 20.83,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 22.3,
        "rainfallMm": 133.6
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 22.1,
        "rainfallMm": 18.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 21.6,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 22.66,
        "rainfallMm": 100.7
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 22.21,
        "rainfallMm": 223.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 21.65,
        "rainfallMm": 25.2
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 21.75,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 21.45,
        "rainfallMm": 92.4
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 21.71,
        "rainfallMm": 101.5
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 21.55,
        "rainfallMm": 31.3
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 6.15,
        "rainfallMm": 0.0
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 22.04,
        "rainfallMm": 114.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 21.94,
        "rainfallMm": 148.4
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 22.53,
        "rainfallMm": 149.1
      }
    ]
  },
  {
    "id": "W05261",
    "name": "Well W05261 (Belgaum)",
    "location": "Belgaum District",
    "depthTotalMeters": 9.2,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 16.1667,
    "longitude": 74.5875,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 6.41,
        "rainfallMm": 0.4
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 6.05,
        "rainfallMm": 41.8
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 4.56,
        "rainfallMm": 190.3
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 3.01,
        "rainfallMm": 5.2
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 3.6,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 4.7,
        "rainfallMm": 210.7
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 3.65,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 6.84,
        "rainfallMm": 23.7
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 4.8,
        "rainfallMm": 189.6
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 5.0,
        "rainfallMm": 21.9
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 3.53,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 7.0,
        "rainfallMm": 11.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 5.29,
        "rainfallMm": 187.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 4.17,
        "rainfallMm": 31.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 4.13,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 6.83,
        "rainfallMm": 85.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 5.2,
        "rainfallMm": 185.1
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 5.78,
        "rainfallMm": 63.5
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 4.2,
        "rainfallMm": 8.9
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 7.09,
        "rainfallMm": 17.4
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 4.76,
        "rainfallMm": 165.3
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 4.96,
        "rainfallMm": 97.8
      }
    ]
  },
  {
    "id": "W05747",
    "name": "Well W05747 (Belgaum)",
    "location": "Belgaum District",
    "depthTotalMeters": 9.1,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 16.2667,
    "longitude": 74.8708,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 2.55,
        "rainfallMm": 0.4
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 6.77,
        "rainfallMm": 41.8
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 1.62,
        "rainfallMm": 190.3
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 1.46,
        "rainfallMm": 5.2
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 1.92,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 2.4,
        "rainfallMm": 210.7
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 1.45,
        "rainfallMm": 41.0
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 1.79,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 4.76,
        "rainfallMm": 23.7
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 0.91,
        "rainfallMm": 189.6
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 1.48,
        "rainfallMm": 21.9
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 1.79,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 3.95,
        "rainfallMm": 11.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 0.5,
        "rainfallMm": 187.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 1.09,
        "rainfallMm": 31.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 1.5,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 5.9,
        "rainfallMm": 85.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 1.41,
        "rainfallMm": 185.1
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 1.29,
        "rainfallMm": 63.5
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 0.65,
        "rainfallMm": 8.9
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 1.3,
        "rainfallMm": 17.4
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 6.99,
        "rainfallMm": 165.3
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 1.25,
        "rainfallMm": 97.8
      }
    ]
  },
  {
    "id": "W06142",
    "name": "Well W06142 (Bellary)",
    "location": "Bellary District",
    "depthTotalMeters": 13.0,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 14.8444,
    "longitude": 76.5222,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 9.26,
        "rainfallMm": 8.0
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 4.1,
        "rainfallMm": 7.4
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 95.6
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 28.1
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 61.2
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 7.3,
        "rainfallMm": 6.1
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 36.6
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 100.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 9.5,
        "rainfallMm": 29.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.78,
        "rainfallMm": 68.0
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 19.2
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 9.54,
        "rainfallMm": 88.9
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 1.52,
        "rainfallMm": 298.8
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 2.36,
        "rainfallMm": 127.4
      }
    ]
  },
  {
    "id": "W05777",
    "name": "Well W05777 (Bellary)",
    "location": "Bellary District",
    "depthTotalMeters": 25.6,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 14.925,
    "longitude": 75.8417,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 16.98,
        "rainfallMm": 8.0
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 19.7,
        "rainfallMm": 54.6
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 19.3,
        "rainfallMm": 113.5
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 11.06,
        "rainfallMm": 7.4
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 17.57,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 16.42,
        "rainfallMm": 95.6
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 15.91,
        "rainfallMm": 28.1
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 17.63,
        "rainfallMm": 61.2
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 15.91,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 17.87,
        "rainfallMm": 51.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 17.35,
        "rainfallMm": 65.1
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 6.82,
        "rainfallMm": 6.1
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 17.03,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 11.57,
        "rainfallMm": 100.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 10.93,
        "rainfallMm": 29.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 9.5,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 12.0,
        "rainfallMm": 69.4
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 12.32,
        "rainfallMm": 108.8
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 8.16,
        "rainfallMm": 68.0
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 10.59,
        "rainfallMm": 19.2
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 11.28,
        "rainfallMm": 88.9
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 11.71,
        "rainfallMm": 298.8
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 10.2,
        "rainfallMm": 127.4
      }
    ]
  },
  {
    "id": "W21346",
    "name": "Well W21346 (Bidar)",
    "location": "Bidar District",
    "depthTotalMeters": 16.3,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 17.8917,
    "longitude": 77.3292,
    "records": [
      {
        "date": "2007-05",
        "waterLevelDepthM": 12.55,
        "rainfallMm": 25.7
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 5.13,
        "rainfallMm": 161.9
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 5.14,
        "rainfallMm": 15.9
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 12.55,
        "rainfallMm": 2.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 12.55,
        "rainfallMm": 263.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 4.61,
        "rainfallMm": 0.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 6.97,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 12.55,
        "rainfallMm": 10.2
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 12.55,
        "rainfallMm": 193.3
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 12.55,
        "rainfallMm": 23.5
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 12.55,
        "rainfallMm": 1.8
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 12.55,
        "rainfallMm": 16.3
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 3.07,
        "rainfallMm": 339.1
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 2.45,
        "rainfallMm": 51.8
      }
    ]
  },
  {
    "id": "W05801",
    "name": "Well W05801 (Bidar)",
    "location": "Bidar District",
    "depthTotalMeters": 6.9,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 18.0667,
    "longitude": 77.2583,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 2.4,
        "rainfallMm": 28.8
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 5.28,
        "rainfallMm": 11.7
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 2.7,
        "rainfallMm": 120.2
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 1.94,
        "rainfallMm": 0.3
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 0.96,
        "rainfallMm": 186.2
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 0.98,
        "rainfallMm": 3.6
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 2.12,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 4.02,
        "rainfallMm": 25.7
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 1.73,
        "rainfallMm": 161.9
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 2.12,
        "rainfallMm": 15.9
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 2.13,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 1.2,
        "rainfallMm": 2.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 2.18,
        "rainfallMm": 263.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 1.94,
        "rainfallMm": 0.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 2.73,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 4.06,
        "rainfallMm": 10.2
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 2.23,
        "rainfallMm": 193.3
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.3,
        "rainfallMm": 23.5
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 2.18,
        "rainfallMm": 1.8
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 4.79,
        "rainfallMm": 16.3
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 1.27,
        "rainfallMm": 339.1
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 0.8,
        "rainfallMm": 51.8
      }
    ]
  },
  {
    "id": "W05824",
    "name": "Well W05824 (Bijapur)",
    "location": "Bijapur District",
    "depthTotalMeters": 7.5,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 16.2833,
    "longitude": 76.1,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 1.67,
        "rainfallMm": 3.1
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 5.8,
        "rainfallMm": 44.0
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 4.67,
        "rainfallMm": 87.5
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 3.23,
        "rainfallMm": 0.6
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 1.67,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 1.07,
        "rainfallMm": 101.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 0.92,
        "rainfallMm": 21.9
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 1.67,
        "rainfallMm": 31.3
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 4.17,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 3.32,
        "rainfallMm": 18.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 1.84,
        "rainfallMm": 116.1
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 1.17,
        "rainfallMm": 4.0
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 2.62,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 1.72,
        "rainfallMm": 23.6
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 2.22,
        "rainfallMm": 92.5
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 1.47,
        "rainfallMm": 19.0
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 1.39,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 1.62,
        "rainfallMm": 59.9
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 1.42,
        "rainfallMm": 178.1
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 1.12,
        "rainfallMm": 33.5
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 1.57,
        "rainfallMm": 8.5
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 1.12,
        "rainfallMm": 39.4
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 0.92,
        "rainfallMm": 170.9
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 1.07,
        "rainfallMm": 44.1
      }
    ]
  },
  {
    "id": "W06167",
    "name": "Well W06167 (Bijapur)",
    "location": "Bijapur District",
    "depthTotalMeters": 10.8,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 16.2833,
    "longitude": 76.1125,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 8.32,
        "rainfallMm": 3.1
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 7.87,
        "rainfallMm": 44.0
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 7.09,
        "rainfallMm": 87.5
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 5.39,
        "rainfallMm": 0.6
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 5.82,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 5.14,
        "rainfallMm": 101.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 4.42,
        "rainfallMm": 21.9
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 2.87,
        "rainfallMm": 31.3
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 5.72,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 3.67,
        "rainfallMm": 18.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 1.9,
        "rainfallMm": 116.1
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 1.65,
        "rainfallMm": 4.0
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 2.47,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 2.87,
        "rainfallMm": 23.6
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 3.57,
        "rainfallMm": 92.5
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 2.42,
        "rainfallMm": 19.0
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 1.73,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 2.97,
        "rainfallMm": 59.9
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 2.97,
        "rainfallMm": 178.1
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.27,
        "rainfallMm": 33.5
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 2.77,
        "rainfallMm": 8.5
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 2.82,
        "rainfallMm": 39.4
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 2.37,
        "rainfallMm": 44.1
      }
    ]
  },
  {
    "id": "W06171",
    "name": "Well W06171 (Chamrajnagar)",
    "location": "Chamrajnagar District",
    "depthTotalMeters": 12.9,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 11.7778,
    "longitude": 76.55,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 9.55,
        "rainfallMm": 8.8
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 9.93,
        "rainfallMm": 117.8
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 4.17,
        "rainfallMm": 111.6
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 2.31,
        "rainfallMm": 144.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 3.72,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 4.71,
        "rainfallMm": 114.1
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 2.95,
        "rainfallMm": 33.6
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 2.0,
        "rainfallMm": 111.1
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 2.99,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 5.2,
        "rainfallMm": 93.2
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 1.6,
        "rainfallMm": 136.4
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 1.03,
        "rainfallMm": 57.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 3.41,
        "rainfallMm": 0.6
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 1.76,
        "rainfallMm": 81.2
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 1.47,
        "rainfallMm": 168.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 1.95,
        "rainfallMm": 44.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 2.17,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 5.27,
        "rainfallMm": 100.8
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 2.03,
        "rainfallMm": 106.7
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.93,
        "rainfallMm": 106.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 3.95,
        "rainfallMm": 0.7
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 6.85,
        "rainfallMm": 100.2
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 1.74,
        "rainfallMm": 95.4
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 1.5,
        "rainfallMm": 225.3
      }
    ]
  },
  {
    "id": "W05545",
    "name": "Well W05545 (Chamrajnagar)",
    "location": "Chamrajnagar District",
    "depthTotalMeters": 4.4,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 11.8417,
    "longitude": 76.8167,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 3.31,
        "rainfallMm": 8.8
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 1.92,
        "rainfallMm": 117.8
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 2.44,
        "rainfallMm": 111.6
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 0.11,
        "rainfallMm": 144.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 3.23,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 2.28,
        "rainfallMm": 114.1
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 2.58,
        "rainfallMm": 33.6
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 1.28,
        "rainfallMm": 111.1
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 2.95,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 3.07,
        "rainfallMm": 93.2
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 2.85,
        "rainfallMm": 136.4
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 0.67,
        "rainfallMm": 57.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 3.35,
        "rainfallMm": 0.6
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 2.92,
        "rainfallMm": 81.2
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 3.04,
        "rainfallMm": 168.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 2.37,
        "rainfallMm": 44.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 2.3,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 1.8,
        "rainfallMm": 100.8
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 2.68,
        "rainfallMm": 106.7
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.47,
        "rainfallMm": 106.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 3.3,
        "rainfallMm": 0.7
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 3.0,
        "rainfallMm": 100.2
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 2.6,
        "rainfallMm": 95.4
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 0.93,
        "rainfallMm": 225.3
      }
    ]
  },
  {
    "id": "W06309",
    "name": "Well W06309 (Chikkaballapura)",
    "location": "Chikkaballapura District",
    "depthTotalMeters": 43.6,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 13.5083,
    "longitude": 77.9583,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 20.06,
        "rainfallMm": 1.4
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 25.26,
        "rainfallMm": 84.2
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 25.26,
        "rainfallMm": 142.4
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 16.76,
        "rainfallMm": 121.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 22.34,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 22.66,
        "rainfallMm": 73.3
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 24.21,
        "rainfallMm": 71.7
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 24.43,
        "rainfallMm": 86.5
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 19.01,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 31.76,
        "rainfallMm": 143.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 33.55,
        "rainfallMm": 24.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 25.16,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 32.49,
        "rainfallMm": 112.4
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 31.73,
        "rainfallMm": 126.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 16.35,
        "rainfallMm": 37.7
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 30.34,
        "rainfallMm": 67.2
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 31.43,
        "rainfallMm": 120.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 29.56,
        "rainfallMm": 66.5
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 28.19,
        "rainfallMm": 0.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 30.35,
        "rainfallMm": 139.6
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 14.54,
        "rainfallMm": 76.3
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 19.61,
        "rainfallMm": 178.6
      }
    ]
  },
  {
    "id": "W05416",
    "name": "Well W05416 (Chikkaballapura)",
    "location": "Chikkaballapura District",
    "depthTotalMeters": 13.4,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 13.4917,
    "longitude": 77.4708,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 7.41,
        "rainfallMm": 1.4
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 6.47,
        "rainfallMm": 121.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 8.78,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 7.58,
        "rainfallMm": 73.3
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 7.72,
        "rainfallMm": 86.5
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 6.72,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 10.32,
        "rainfallMm": 118.6
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 8.32,
        "rainfallMm": 143.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 6.91,
        "rainfallMm": 24.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 8.84,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 10.32,
        "rainfallMm": 112.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 6.96,
        "rainfallMm": 37.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 8.7,
        "rainfallMm": 0.1
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 5.42,
        "rainfallMm": 67.2
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 10.32,
        "rainfallMm": 120.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 8.37,
        "rainfallMm": 66.5
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 9.4,
        "rainfallMm": 0.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 10.32,
        "rainfallMm": 139.6
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 4.94,
        "rainfallMm": 76.3
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 5.62,
        "rainfallMm": 178.6
      }
    ]
  },
  {
    "id": "W05845",
    "name": "Well W05845 (Chikmagalur)",
    "location": "Chikmagalur District",
    "depthTotalMeters": 6.5,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 13.2333,
    "longitude": 75.3542,
    "records": [
      {
        "date": "2005-05",
        "waterLevelDepthM": 4.66,
        "rainfallMm": 84.9
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 3.35,
        "rainfallMm": 522.9
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 3.74,
        "rainfallMm": 25.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 4.51,
        "rainfallMm": 1.6
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 4.99,
        "rainfallMm": 189.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 3.02,
        "rainfallMm": 516.7
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 3.74,
        "rainfallMm": 134.6
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 4.16,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 4.7,
        "rainfallMm": 86.7
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 2.97,
        "rainfallMm": 623.5
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 3.32,
        "rainfallMm": 15.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 4.06,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 4.66,
        "rainfallMm": 49.2
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 2.98,
        "rainfallMm": 629.3
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 3.76,
        "rainfallMm": 17.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 4.04,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 4.75,
        "rainfallMm": 104.5
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 2.93,
        "rainfallMm": 208.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 3.55,
        "rainfallMm": 93.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 3.96,
        "rainfallMm": 10.5
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 2.52,
        "rainfallMm": 114.9
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 3.26,
        "rainfallMm": 473.0
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 3.32,
        "rainfallMm": 221.2
      }
    ]
  },
  {
    "id": "W05324",
    "name": "Well W05324 (Chikmagalur)",
    "location": "Chikmagalur District",
    "depthTotalMeters": 16.7,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 13.5042,
    "longitude": 75.2083,
    "records": [
      {
        "date": "2005-05",
        "waterLevelDepthM": 12.82,
        "rainfallMm": 84.9
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 6.27,
        "rainfallMm": 522.9
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 9.32,
        "rainfallMm": 25.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 11.35,
        "rainfallMm": 1.6
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 12.4,
        "rainfallMm": 189.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 5.63,
        "rainfallMm": 516.7
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 9.3,
        "rainfallMm": 134.6
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 10.41,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 12.21,
        "rainfallMm": 86.7
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 6.49,
        "rainfallMm": 623.5
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 8.55,
        "rainfallMm": 15.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 10.32,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 12.22,
        "rainfallMm": 49.2
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 6.48,
        "rainfallMm": 629.3
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 9.65,
        "rainfallMm": 17.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 10.25,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 12.53,
        "rainfallMm": 104.5
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 7.95,
        "rainfallMm": 208.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 5.67,
        "rainfallMm": 93.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 10.47,
        "rainfallMm": 10.5
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 9.55,
        "rainfallMm": 114.9
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 7.55,
        "rainfallMm": 473.0
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 9.5,
        "rainfallMm": 221.2
      }
    ]
  },
  {
    "id": "W06193",
    "name": "Well W06193 (Chitradurga)",
    "location": "Chitradurga District",
    "depthTotalMeters": 31.5,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 14.2194,
    "longitude": 76.1167,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 18.76,
        "rainfallMm": 7.2
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 18.06,
        "rainfallMm": 56.0
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 22.92,
        "rainfallMm": 133.3
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 12.32,
        "rainfallMm": 35.2
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 21.45,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 15.18,
        "rainfallMm": 66.8
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 24.22,
        "rainfallMm": 24.4
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 14.68,
        "rainfallMm": 106.7
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 12.44,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 17.72,
        "rainfallMm": 74.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 17.88,
        "rainfallMm": 75.9
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 16.63,
        "rainfallMm": 9.7
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 14.84,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 18.02,
        "rainfallMm": 77.5
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 18.12,
        "rainfallMm": 128.7
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 17.73,
        "rainfallMm": 15.0
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 17.47,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 18.16,
        "rainfallMm": 148.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 11.17,
        "rainfallMm": 152.4
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 8.62,
        "rainfallMm": 59.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 17.64,
        "rainfallMm": 7.5
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 7.86,
        "rainfallMm": 191.8
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 2.07,
        "rainfallMm": 196.9
      }
    ]
  },
  {
    "id": "W05558",
    "name": "Well W05558 (Chitradurga)",
    "location": "Chitradurga District",
    "depthTotalMeters": 17.5,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 14.2167,
    "longitude": 76.4,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 11.87,
        "rainfallMm": 7.2
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 12.82,
        "rainfallMm": 56.0
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 13.43,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 7.24,
        "rainfallMm": 106.7
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 10.4,
        "rainfallMm": 74.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 6.73,
        "rainfallMm": 75.9
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 1.51,
        "rainfallMm": 9.7
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 5.68,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 6.42,
        "rainfallMm": 77.5
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 5.05,
        "rainfallMm": 128.7
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 3.42,
        "rainfallMm": 15.0
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 6.39,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 4.46,
        "rainfallMm": 148.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 3.66,
        "rainfallMm": 152.4
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 1.86,
        "rainfallMm": 59.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 5.07,
        "rainfallMm": 7.5
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 1.92,
        "rainfallMm": 140.2
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 1.44,
        "rainfallMm": 191.8
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 1.12,
        "rainfallMm": 196.9
      }
    ]
  },
  {
    "id": "W21095",
    "name": "Well W21095 (Dakshina Kannada)",
    "location": "Dakshina Kannada District",
    "depthTotalMeters": 17.8,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 12.5533,
    "longitude": 75.3839,
    "records": [
      {
        "date": "2006-11",
        "waterLevelDepthM": 11.1,
        "rainfallMm": 157.2
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 13.59,
        "rainfallMm": 93.2
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 9.04,
        "rainfallMm": 834.1
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 11.57,
        "rainfallMm": 62.9
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 12.52,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 13.49,
        "rainfallMm": 93.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 9.95,
        "rainfallMm": 721.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 11.98,
        "rainfallMm": 23.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 12.48,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 616.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 12.1,
        "rainfallMm": 195.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 12.7,
        "rainfallMm": 15.5
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 13.67,
        "rainfallMm": 129.5
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 9.45,
        "rainfallMm": 763.6
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 10.42,
        "rainfallMm": 330.4
      }
    ]
  },
  {
    "id": "W06551",
    "name": "Well W06551 (Dakshina Kannada)",
    "location": "Dakshina Kannada District",
    "depthTotalMeters": 12.2,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 12.5667,
    "longitude": 75.4,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 7.75,
        "rainfallMm": 0.0
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 5.35,
        "rainfallMm": 75.2
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 1.1,
        "rainfallMm": 686.3
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 3.6,
        "rainfallMm": 63.8
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 5.58,
        "rainfallMm": 0.9
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 2.58,
        "rainfallMm": 577.2
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 2.08,
        "rainfallMm": 714.0
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 7.2,
        "rainfallMm": 157.2
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 3.9,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 5.58,
        "rainfallMm": 93.2
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 1.77,
        "rainfallMm": 834.1
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 2.65,
        "rainfallMm": 62.9
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 8.18,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 7.57,
        "rainfallMm": 93.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 3.08,
        "rainfallMm": 721.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 8.9,
        "rainfallMm": 23.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 5.9,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 5.09,
        "rainfallMm": 182.2
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 3.05,
        "rainfallMm": 616.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 5.87,
        "rainfallMm": 195.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 9.42,
        "rainfallMm": 15.5
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 7.15,
        "rainfallMm": 129.5
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 2.95,
        "rainfallMm": 763.6
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 3.0,
        "rainfallMm": 330.4
      }
    ]
  },
  {
    "id": "W05355",
    "name": "Well W05355 (Davanagere)",
    "location": "Davanagere District",
    "depthTotalMeters": 43.0,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 14.4333,
    "longitude": 76.3,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 26.87,
        "rainfallMm": 4.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 28.43,
        "rainfallMm": 45.2
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 31.9,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 22.34,
        "rainfallMm": 90.2
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 12.57,
        "rainfallMm": 36.3
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 30.28,
        "rainfallMm": 123.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 23.15,
        "rainfallMm": 6.5
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 27.91,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 26.6,
        "rainfallMm": 90.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 28.11,
        "rainfallMm": 116.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 19.75,
        "rainfallMm": 34.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 23.9,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 33.1,
        "rainfallMm": 130.8
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 17.0,
        "rainfallMm": 160.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 10.57,
        "rainfallMm": 39.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 22.7,
        "rainfallMm": 17.7
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 14.6,
        "rainfallMm": 61.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 16.04,
        "rainfallMm": 193.2
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 12.05,
        "rainfallMm": 218.5
      }
    ]
  },
  {
    "id": "W05569",
    "name": "Well W05569 (Davanagere)",
    "location": "Davanagere District",
    "depthTotalMeters": 23.8,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 14.0167,
    "longitude": 75.9167,
    "records": [
      {
        "date": "2005-08",
        "waterLevelDepthM": 13.99,
        "rainfallMm": 124.2
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 13.69,
        "rainfallMm": 28.3
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 18.29,
        "rainfallMm": 107.5
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 15.79,
        "rainfallMm": 49.3
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 15.21,
        "rainfallMm": 90.2
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 14.84,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 18.11,
        "rainfallMm": 36.3
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 14.74,
        "rainfallMm": 123.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 11.69,
        "rainfallMm": 6.5
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 15.79,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 13.69,
        "rainfallMm": 90.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 11.79,
        "rainfallMm": 116.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 10.74,
        "rainfallMm": 34.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 12.69,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 13.89,
        "rainfallMm": 130.8
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 11.57,
        "rainfallMm": 160.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 8.97,
        "rainfallMm": 39.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 10.95,
        "rainfallMm": 17.7
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 13.79,
        "rainfallMm": 61.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 10.39,
        "rainfallMm": 193.2
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 7.45,
        "rainfallMm": 218.5
      }
    ]
  },
  {
    "id": "W05579",
    "name": "Well W05579 (Dharwad)",
    "location": "Dharwad District",
    "depthTotalMeters": 32.8,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 15.1167,
    "longitude": 75.3667,
    "records": [
      {
        "date": "2005-05",
        "waterLevelDepthM": 25.23,
        "rainfallMm": 99.7
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 24.22,
        "rainfallMm": 125.1
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 13.3,
        "rainfallMm": 36.6
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 20.61,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 23.8,
        "rainfallMm": 122.5
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 21.0,
        "rainfallMm": 50.0
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 17.2,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 24.5,
        "rainfallMm": 38.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 23.2,
        "rainfallMm": 155.2
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 16.71,
        "rainfallMm": 19.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 21.9,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 14.9,
        "rainfallMm": 35.8
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 15.87,
        "rainfallMm": 175.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 16.7,
        "rainfallMm": 82.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 14.41,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 21.1,
        "rainfallMm": 48.0
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 21.51,
        "rainfallMm": 59.2
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 17.95,
        "rainfallMm": 55.2
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 18.5,
        "rainfallMm": 8.6
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 18.6,
        "rainfallMm": 156.5
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 17.0,
        "rainfallMm": 121.4
      }
    ]
  },
  {
    "id": "W05578",
    "name": "Well W05578 (Dharwad)",
    "location": "Dharwad District",
    "depthTotalMeters": 21.9,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 15.1333,
    "longitude": 74.9333,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 14.0,
        "rainfallMm": 9.5
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 12.65,
        "rainfallMm": 99.7
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 0.58,
        "rainfallMm": 125.1
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 0.49,
        "rainfallMm": 36.6
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 6.54,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 7.95,
        "rainfallMm": 122.5
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 4.4,
        "rainfallMm": 50.0
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 1.29,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 10.2,
        "rainfallMm": 38.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 2.35,
        "rainfallMm": 155.2
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 1.09,
        "rainfallMm": 19.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 4.7,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 16.88,
        "rainfallMm": 35.8
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 1.03,
        "rainfallMm": 175.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 5.07,
        "rainfallMm": 82.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 6.93,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 1.76,
        "rainfallMm": 48.0
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 5.51,
        "rainfallMm": 59.2
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 4.04,
        "rainfallMm": 55.2
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 9.6,
        "rainfallMm": 8.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 8.45,
        "rainfallMm": 76.1
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 1.65,
        "rainfallMm": 156.5
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 1.53,
        "rainfallMm": 121.4
      }
    ]
  },
  {
    "id": "W06224",
    "name": "Well W06224 (Gadag)",
    "location": "Gadag District",
    "depthTotalMeters": 11.4,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 15.2083,
    "longitude": 75.8833,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 6.02,
        "rainfallMm": 0.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 4.48,
        "rainfallMm": 69.5
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 3.0,
        "rainfallMm": 91.2
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 3.37,
        "rainfallMm": 9.5
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 1.81,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 4.22,
        "rainfallMm": 101.5
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 6.87,
        "rainfallMm": 35.6
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 3.72,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 7.87,
        "rainfallMm": 49.3
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 0.77,
        "rainfallMm": 85.8
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 0.5,
        "rainfallMm": 13.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 6.97,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 3.77,
        "rainfallMm": 46.4
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 8.57,
        "rainfallMm": 60.7
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 8.77,
        "rainfallMm": 98.0
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 1.22,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 0.89,
        "rainfallMm": 242.8
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 1.77,
        "rainfallMm": 44.7
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 4.97,
        "rainfallMm": 6.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 4.29,
        "rainfallMm": 71.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 7.62,
        "rainfallMm": 158.9
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 5.89,
        "rainfallMm": 147.6
      }
    ]
  },
  {
    "id": "W05887",
    "name": "Well W05887 (Gadag)",
    "location": "Gadag District",
    "depthTotalMeters": 16.1,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 15.8,
    "longitude": 75.75,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 12.42,
        "rainfallMm": 0.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 11.03,
        "rainfallMm": 69.5
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 10.38,
        "rainfallMm": 91.2
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 10.07,
        "rainfallMm": 9.5
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 10.28,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 10.72,
        "rainfallMm": 101.5
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 10.82,
        "rainfallMm": 35.6
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 10.42,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 11.17,
        "rainfallMm": 49.3
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 11.05,
        "rainfallMm": 85.8
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 9.93,
        "rainfallMm": 13.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 12.22,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 9.73,
        "rainfallMm": 60.7
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 9.82,
        "rainfallMm": 98.0
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 10.27,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 10.48,
        "rainfallMm": 242.8
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 8.97,
        "rainfallMm": 44.7
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 9.92,
        "rainfallMm": 6.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 9.34,
        "rainfallMm": 71.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 9.77,
        "rainfallMm": 158.9
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 6.91,
        "rainfallMm": 147.6
      }
    ]
  },
  {
    "id": "W06574",
    "name": "Well W06574 (Gulbarga)",
    "location": "Gulbarga District",
    "depthTotalMeters": 8.5,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 17.0625,
    "longitude": 76.9917,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 3.16,
        "rainfallMm": 24.9
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 3.6,
        "rainfallMm": 21.3
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 0.55,
        "rainfallMm": 138.6
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 0.66,
        "rainfallMm": 1.1
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 1.45,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 6.56,
        "rainfallMm": 85.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 2.18,
        "rainfallMm": 51.1
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 1.14,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 3.01,
        "rainfallMm": 23.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 0.3,
        "rainfallMm": 149.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 0.92,
        "rainfallMm": 14.1
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 2.22,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 3.15,
        "rainfallMm": 5.1
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 0.69,
        "rainfallMm": 152.6
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 1.51,
        "rainfallMm": 16.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 1.95,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 4.0,
        "rainfallMm": 30.4
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 0.93,
        "rainfallMm": 198.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 1.69,
        "rainfallMm": 38.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 2.46,
        "rainfallMm": 7.8
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 3.4,
        "rainfallMm": 27.5
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 1.05,
        "rainfallMm": 245.6
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 0.4,
        "rainfallMm": 45.1
      }
    ]
  },
  {
    "id": "W06572",
    "name": "Well W06572 (Gulbarga)",
    "location": "Gulbarga District",
    "depthTotalMeters": 12.0,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 17.075,
    "longitude": 77.0083,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 8.58,
        "rainfallMm": 24.9
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 8.55,
        "rainfallMm": 21.3
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 8.1,
        "rainfallMm": 138.6
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 6.9,
        "rainfallMm": 1.1
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 8.46,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 8.04,
        "rainfallMm": 85.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 7.9,
        "rainfallMm": 51.1
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 7.37,
        "rainfallMm": 32.3
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 6.51,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 8.7,
        "rainfallMm": 23.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 7.4,
        "rainfallMm": 149.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 7.26,
        "rainfallMm": 14.1
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 8.37,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 8.57,
        "rainfallMm": 5.1
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 6.95,
        "rainfallMm": 152.6
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 7.5,
        "rainfallMm": 16.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 8.22,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 8.93,
        "rainfallMm": 30.4
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 8.07,
        "rainfallMm": 198.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 7.13,
        "rainfallMm": 38.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 8.38,
        "rainfallMm": 7.8
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 9.22,
        "rainfallMm": 27.5
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 7.47,
        "rainfallMm": 245.6
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 7.27,
        "rainfallMm": 45.1
      }
    ]
  },
  {
    "id": "W06596",
    "name": "Well W06596 (Hassan)",
    "location": "Hassan District",
    "depthTotalMeters": 10.7,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 12.8556,
    "longitude": 76.4875,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 8.2,
        "rainfallMm": 17.6
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 5.53,
        "rainfallMm": 114.0
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 3.08,
        "rainfallMm": 211.8
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 0.85,
        "rainfallMm": 57.5
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 3.89,
        "rainfallMm": 0.1
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 3.95,
        "rainfallMm": 142.0
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 4.62,
        "rainfallMm": 98.2
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 4.6,
        "rainfallMm": 98.1
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 4.98,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 6.3,
        "rainfallMm": 72.3
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 3.69,
        "rainfallMm": 220.8
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 0.88,
        "rainfallMm": 16.7
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 5.42,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 2.6,
        "rainfallMm": 87.8
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 0.75,
        "rainfallMm": 257.6
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 1.64,
        "rainfallMm": 24.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 3.06,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 2.6,
        "rainfallMm": 97.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 1.3,
        "rainfallMm": 165.4
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.15,
        "rainfallMm": 56.9
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 2.4,
        "rainfallMm": 16.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 3.15,
        "rainfallMm": 128.4
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 0.75,
        "rainfallMm": 178.2
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 1.37,
        "rainfallMm": 211.2
      }
    ]
  },
  {
    "id": "W05921",
    "name": "Well W05921 (Hassan)",
    "location": "Hassan District",
    "depthTotalMeters": 17.7,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 13.2167,
    "longitude": 75.9833,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 9.84,
        "rainfallMm": 17.6
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 10.67,
        "rainfallMm": 0.1
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 12.34,
        "rainfallMm": 142.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 13.61,
        "rainfallMm": 72.3
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 11.35,
        "rainfallMm": 220.8
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 3.34,
        "rainfallMm": 16.7
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 13.61,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 8.34,
        "rainfallMm": 87.8
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 6.19,
        "rainfallMm": 257.6
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 2.34,
        "rainfallMm": 24.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 6.04,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 3.94,
        "rainfallMm": 97.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 2.34,
        "rainfallMm": 165.4
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.24,
        "rainfallMm": 56.9
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 3.07,
        "rainfallMm": 16.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 2.34,
        "rainfallMm": 128.4
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 2.19,
        "rainfallMm": 178.2
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 2.06,
        "rainfallMm": 211.2
      }
    ]
  },
  {
    "id": "W06604",
    "name": "Well W06604 (Haveri)",
    "location": "Haveri District",
    "depthTotalMeters": 16.1,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 14.4167,
    "longitude": 75.6083,
    "records": [
      {
        "date": "2005-05",
        "waterLevelDepthM": 10.6,
        "rainfallMm": 52.6
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 12.4,
        "rainfallMm": 113.4
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 12.4,
        "rainfallMm": 68.3
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 12.4,
        "rainfallMm": 72.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 12.4,
        "rainfallMm": 200.4
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 12.4,
        "rainfallMm": 18.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 12.4,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 10.6,
        "rainfallMm": 77.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 10.54,
        "rainfallMm": 170.9
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 10.54,
        "rainfallMm": 24.6
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 10.54,
        "rainfallMm": 60.9
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 10.54,
        "rainfallMm": 7.8
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 10.54,
        "rainfallMm": 72.6
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 10.54,
        "rainfallMm": 162.6
      }
    ]
  },
  {
    "id": "W05935",
    "name": "Well W05935 (Haveri)",
    "location": "Haveri District",
    "depthTotalMeters": 57.6,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 14.8917,
    "longitude": 75.575,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 22.3,
        "rainfallMm": 3.5
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 35.3,
        "rainfallMm": 52.6
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 11.93,
        "rainfallMm": 136.9
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 19.85,
        "rainfallMm": 4.0
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 14.74,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 44.32,
        "rainfallMm": 113.4
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 10.6,
        "rainfallMm": 123.4
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 9.9,
        "rainfallMm": 68.3
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 13.25,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 38.05,
        "rainfallMm": 72.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 10.5,
        "rainfallMm": 200.4
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 6.26,
        "rainfallMm": 18.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 11.2,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 12.3,
        "rainfallMm": 77.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 8.4,
        "rainfallMm": 170.9
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 12.42,
        "rainfallMm": 24.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 10.4,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 15.95,
        "rainfallMm": 60.9
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 9.68,
        "rainfallMm": 97.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 10.0,
        "rainfallMm": 54.1
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 10.4,
        "rainfallMm": 7.8
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 12.38,
        "rainfallMm": 72.6
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 8.7,
        "rainfallMm": 154.5
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 9.7,
        "rainfallMm": 162.6
      }
    ]
  },
  {
    "id": "W05623",
    "name": "Well W05623 (Kodagu)",
    "location": "Kodagu District",
    "depthTotalMeters": 9.9,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 12.2167,
    "longitude": 75.9417,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 4.37,
        "rainfallMm": 7.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 5.62,
        "rainfallMm": 77.4
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 3.47,
        "rainfallMm": 651.3
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 3.72,
        "rainfallMm": 66.9
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 4.52,
        "rainfallMm": 0.1
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 3.45,
        "rainfallMm": 513.1
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 3.17,
        "rainfallMm": 489.8
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 4.62,
        "rainfallMm": 91.3
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 5.12,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 5.01,
        "rainfallMm": 53.6
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 6.4,
        "rainfallMm": 884.7
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 3.92,
        "rainfallMm": 54.4
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 7.59,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 4.52,
        "rainfallMm": 60.2
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 3.92,
        "rainfallMm": 577.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 4.12,
        "rainfallMm": 10.1
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 4.62,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 4.54,
        "rainfallMm": 74.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 3.89,
        "rainfallMm": 271.3
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 4.62,
        "rainfallMm": 161.2
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 4.54,
        "rainfallMm": 12.4
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 4.84,
        "rainfallMm": 109.2
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 4.07,
        "rainfallMm": 398.2
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 4.47,
        "rainfallMm": 251.6
      }
    ]
  },
  {
    "id": "W05406",
    "name": "Well W05406 (Kodagu)",
    "location": "Kodagu District",
    "depthTotalMeters": 16.0,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 12.2417,
    "longitude": 75.8667,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 8.97,
        "rainfallMm": 7.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 12.3,
        "rainfallMm": 77.4
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 5.29,
        "rainfallMm": 651.3
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 6.96,
        "rainfallMm": 66.9
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 9.2,
        "rainfallMm": 0.1
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 10.88,
        "rainfallMm": 513.1
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 5.18,
        "rainfallMm": 489.8
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 4.61,
        "rainfallMm": 91.3
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 8.03,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 9.74,
        "rainfallMm": 53.6
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 4.36,
        "rainfallMm": 884.7
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 6.43,
        "rainfallMm": 54.4
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 8.57,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 9.28,
        "rainfallMm": 60.2
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 6.28,
        "rainfallMm": 577.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 7.73,
        "rainfallMm": 10.1
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 8.48,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 9.59,
        "rainfallMm": 74.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 6.48,
        "rainfallMm": 271.3
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 7.73,
        "rainfallMm": 161.2
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 8.71,
        "rainfallMm": 12.4
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 9.63,
        "rainfallMm": 109.2
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 7.08,
        "rainfallMm": 398.2
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 7.58,
        "rainfallMm": 251.6
      }
    ]
  },
  {
    "id": "W06312",
    "name": "Well W06312 (Kolar)",
    "location": "Kolar District",
    "depthTotalMeters": 39.5,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 13.2389,
    "longitude": 78.2833,
    "records": [
      {
        "date": "2005-05",
        "waterLevelDepthM": 27.0,
        "rainfallMm": 84.2
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": -0.7,
        "rainfallMm": 142.4
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 20.75,
        "rainfallMm": 121.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 25.16,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 18.54,
        "rainfallMm": 71.7
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 18.5,
        "rainfallMm": 86.5
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 22.8,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 18.8,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 26.55,
        "rainfallMm": 112.4
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 28.39,
        "rainfallMm": 126.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 25.46,
        "rainfallMm": 37.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 23.79,
        "rainfallMm": 0.1
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 28.2,
        "rainfallMm": 67.2
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 29.53,
        "rainfallMm": 120.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 27.7,
        "rainfallMm": 66.5
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 22.0,
        "rainfallMm": 0.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 30.09,
        "rainfallMm": 139.6
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 30.37,
        "rainfallMm": 76.3
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 29.57,
        "rainfallMm": 178.6
      }
    ]
  },
  {
    "id": "W06308",
    "name": "Well W06308 (Kolar)",
    "location": "Kolar District",
    "depthTotalMeters": 14.3,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 13.2417,
    "longitude": 78.4917,
    "records": [
      {
        "date": "2005-05",
        "waterLevelDepthM": 6.66,
        "rainfallMm": 84.2
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 2.57,
        "rainfallMm": 121.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 4.47,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 3.29,
        "rainfallMm": 71.7
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 5.16,
        "rainfallMm": 86.5
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 3.06,
        "rainfallMm": 143.3
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 5.06,
        "rainfallMm": 112.4
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 4.46,
        "rainfallMm": 126.2
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 4.54,
        "rainfallMm": 120.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 4.31,
        "rainfallMm": 66.5
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 11.0,
        "rainfallMm": 139.6
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 4.66,
        "rainfallMm": 76.3
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 3.38,
        "rainfallMm": 178.6
      }
    ]
  },
  {
    "id": "W06638",
    "name": "Well W06638 (Koppal)",
    "location": "Koppal District",
    "depthTotalMeters": 17.7,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 15.6361,
    "longitude": 76.0194,
    "records": [
      {
        "date": "2005-08",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 92.5
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 5.6
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 13.6,
        "rainfallMm": 70.1
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 19.2
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 17.7
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 50.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 90.1
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 0.9
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 32.6
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 50.5
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 9.0,
        "rainfallMm": 34.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 74.8
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 8.72,
        "rainfallMm": 174.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 9.6,
        "rainfallMm": 11.3
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 101.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 12.2,
        "rainfallMm": 288.2
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 3.1,
        "rainfallMm": 96.2
      }
    ]
  },
  {
    "id": "W05642",
    "name": "Well W05642 (Koppal)",
    "location": "Koppal District",
    "depthTotalMeters": 13.5,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 15.45,
    "longitude": 76.5222,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 4.47,
        "rainfallMm": 1.5
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 10.35,
        "rainfallMm": 56.6
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 8.15,
        "rainfallMm": 92.5
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 9.3,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 8.55,
        "rainfallMm": 19.2
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 4.45,
        "rainfallMm": 17.7
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 10.1,
        "rainfallMm": 50.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 8.55,
        "rainfallMm": 90.1
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 5.55,
        "rainfallMm": 0.9
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 6.75,
        "rainfallMm": 32.6
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 8.45,
        "rainfallMm": 50.5
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 6.25,
        "rainfallMm": 34.6
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 6.95,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 7.1,
        "rainfallMm": 74.8
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 5.95,
        "rainfallMm": 174.4
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 1.25,
        "rainfallMm": 73.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 6.55,
        "rainfallMm": 11.3
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 5.22,
        "rainfallMm": 101.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 3.64,
        "rainfallMm": 288.2
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 3.32,
        "rainfallMm": 96.2
      }
    ]
  },
  {
    "id": "W21239",
    "name": "Well W21239 (Mandya)",
    "location": "Mandya District",
    "depthTotalMeters": 1.4,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 12.25,
    "longitude": 77.0997,
    "records": [
      {
        "date": "2007-05",
        "waterLevelDepthM": 0.5,
        "rainfallMm": 86.7
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 0.67,
        "rainfallMm": 24.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 0.2,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 0.4,
        "rainfallMm": 34.9
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 0.25,
        "rainfallMm": 112.7
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 0.42,
        "rainfallMm": 14.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 0.18,
        "rainfallMm": 64.6
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 0.16,
        "rainfallMm": 157.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 0.61,
        "rainfallMm": 62.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 1.05,
        "rainfallMm": 7.0
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 0.39,
        "rainfallMm": 88.1
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 0.39,
        "rainfallMm": 113.8
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 0.05,
        "rainfallMm": 183.5
      }
    ]
  },
  {
    "id": "W06002",
    "name": "Well W06002 (Mandya)",
    "location": "Mandya District",
    "depthTotalMeters": 22.7,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 12.4583,
    "longitude": 76.8417,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 16.85,
        "rainfallMm": 26.2
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 8.69,
        "rainfallMm": 183.8
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 11.48,
        "rainfallMm": 142.5
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 9.04,
        "rainfallMm": 78.0
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 14.66,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 13.85,
        "rainfallMm": 108.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 14.75,
        "rainfallMm": 24.7
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 15.28,
        "rainfallMm": 76.1
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 12.47,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 6.18,
        "rainfallMm": 118.8
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 15.65,
        "rainfallMm": 24.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 13.19,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 17.43,
        "rainfallMm": 34.9
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 15.83,
        "rainfallMm": 112.7
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 13.7,
        "rainfallMm": 14.0
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 13.86,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 17.0,
        "rainfallMm": 64.6
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 17.21,
        "rainfallMm": 157.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 10.71,
        "rainfallMm": 62.4
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 15.68,
        "rainfallMm": 7.0
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 12.7,
        "rainfallMm": 88.1
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 10.88,
        "rainfallMm": 113.8
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 9.6,
        "rainfallMm": 183.5
      }
    ]
  },
  {
    "id": "W06342",
    "name": "Well W06342 (Mysore)",
    "location": "Mysore District",
    "depthTotalMeters": 17.2,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 12.3361,
    "longitude": 76.1611,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 3.09,
        "rainfallMm": 11.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 3.27,
        "rainfallMm": 91.9
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 5.09,
        "rainfallMm": 111.2
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 1.75,
        "rainfallMm": 93.3
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 13.22,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 5.52,
        "rainfallMm": 146.6
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 6.07,
        "rainfallMm": 57.8
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 3.55,
        "rainfallMm": 68.0
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 3.33,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 7.85,
        "rainfallMm": 84.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 7.41,
        "rainfallMm": 155.5
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 4.3,
        "rainfallMm": 56.0
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 4.6,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 5.07,
        "rainfallMm": 103.6
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 5.28,
        "rainfallMm": 108.3
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 3.51,
        "rainfallMm": 9.5
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 4.11,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 6.15,
        "rainfallMm": 94.9
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 6.47,
        "rainfallMm": 137.3
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 4.79,
        "rainfallMm": 86.6
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 3.85,
        "rainfallMm": 0.0
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 7.86,
        "rainfallMm": 11.7
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 9.59,
        "rainfallMm": 120.4
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 4.5,
        "rainfallMm": 220.9
      }
    ]
  },
  {
    "id": "W05439",
    "name": "Well W05439 (Mysore)",
    "location": "Mysore District",
    "depthTotalMeters": 29.7,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 12.4708,
    "longitude": 76.1083,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 19.51,
        "rainfallMm": 11.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 17.79,
        "rainfallMm": 91.9
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 15.82,
        "rainfallMm": 111.2
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 4.69,
        "rainfallMm": 93.3
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 13.68,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 9.47,
        "rainfallMm": 146.6
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 11.3,
        "rainfallMm": 57.8
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 11.02,
        "rainfallMm": 68.0
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 7.69,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 16.66,
        "rainfallMm": 84.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 6.06,
        "rainfallMm": 155.5
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 5.83,
        "rainfallMm": 56.0
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 13.69,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 12.11,
        "rainfallMm": 103.6
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 5.39,
        "rainfallMm": 108.3
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 7.9,
        "rainfallMm": 9.5
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 8.06,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 20.9,
        "rainfallMm": 94.9
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 20.5,
        "rainfallMm": 137.3
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 12.4,
        "rainfallMm": 86.6
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 13.75,
        "rainfallMm": 0.0
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 6.85,
        "rainfallMm": 11.7
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 22.82,
        "rainfallMm": 120.4
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 16.67,
        "rainfallMm": 220.9
      }
    ]
  },
  {
    "id": "W06659",
    "name": "Well W06659 (Raichur)",
    "location": "Raichur District",
    "depthTotalMeters": 9.6,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 16.0167,
    "longitude": 77.2833,
    "records": [
      {
        "date": "2005-05",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 26.6
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 101.4
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 4.75,
        "rainfallMm": 4.1
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 25.7
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 29.6
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 5.55,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 37.8
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 4.45,
        "rainfallMm": 76.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 4.05,
        "rainfallMm": 4.9
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 23.3
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 101.8
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 25.1
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 5.25,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 45.1
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 128.0
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 5.97,
        "rainfallMm": 61.6
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 16.4
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 7.41,
        "rainfallMm": 23.4
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 7.14,
        "rainfallMm": 227.0
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 4.75,
        "rainfallMm": 37.1
      }
    ]
  },
  {
    "id": "W06661",
    "name": "Well W06661 (Raichur)",
    "location": "Raichur District",
    "depthTotalMeters": 8.7,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 15.7667,
    "longitude": 76.6,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 4.5,
        "rainfallMm": 3.4
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 5.3,
        "rainfallMm": 101.4
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 3.85,
        "rainfallMm": 4.1
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 4.8,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 6.52,
        "rainfallMm": 56.2
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 5.25,
        "rainfallMm": 25.7
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 3.7,
        "rainfallMm": 29.6
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 4.45,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 6.7,
        "rainfallMm": 37.8
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 3.2,
        "rainfallMm": 76.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 2.7,
        "rainfallMm": 4.9
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 4.0,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 4.89,
        "rainfallMm": 23.3
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 4.0,
        "rainfallMm": 101.8
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 2.9,
        "rainfallMm": 25.1
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 3.3,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 5.45,
        "rainfallMm": 45.1
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 4.42,
        "rainfallMm": 128.0
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.55,
        "rainfallMm": 61.6
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 2.7,
        "rainfallMm": 16.4
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 4.72,
        "rainfallMm": 23.4
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 2.7,
        "rainfallMm": 37.1
      }
    ]
  },
  {
    "id": "W05717",
    "name": "Well W05717 (Ramanagara)",
    "location": "Ramanagara District",
    "depthTotalMeters": 9.7,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 12.3333,
    "longitude": 77.45,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 3.57,
        "rainfallMm": 0.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 1.89,
        "rainfallMm": 122.9
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 2.27,
        "rainfallMm": 163.5
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 1.65,
        "rainfallMm": 97.4
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 2.35,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 1.95,
        "rainfallMm": 72.5
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 2.13,
        "rainfallMm": 31.1
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 2.16,
        "rainfallMm": 79.7
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 2.2,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 3.14,
        "rainfallMm": 76.6
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 3.15,
        "rainfallMm": 133.6
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 2.23,
        "rainfallMm": 18.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 1.32,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 2.28,
        "rainfallMm": 100.7
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 2.75,
        "rainfallMm": 223.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 2.34,
        "rainfallMm": 25.2
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 2.35,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 2.65,
        "rainfallMm": 92.4
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 7.45,
        "rainfallMm": 101.5
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.85,
        "rainfallMm": 31.3
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 2.48,
        "rainfallMm": 0.0
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 2.62,
        "rainfallMm": 114.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 2.25,
        "rainfallMm": 148.4
      }
    ]
  },
  {
    "id": "W05718",
    "name": "Well W05718 (Ramanagara)",
    "location": "Ramanagara District",
    "depthTotalMeters": 12.1,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 12.5583,
    "longitude": 77.425,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 7.96,
        "rainfallMm": 0.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 5.76,
        "rainfallMm": 122.9
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 4.71,
        "rainfallMm": 163.5
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 0.94,
        "rainfallMm": 97.4
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 4.35,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 4.3,
        "rainfallMm": 72.5
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 4.56,
        "rainfallMm": 31.1
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 6.65,
        "rainfallMm": 79.7
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 1.46,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 8.84,
        "rainfallMm": 133.6
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 5.65,
        "rainfallMm": 18.6
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 7.09,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 9.3,
        "rainfallMm": 100.7
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 7.7,
        "rainfallMm": 223.0
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 5.08,
        "rainfallMm": 25.2
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 6.89,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 6.67,
        "rainfallMm": 92.4
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 3.14,
        "rainfallMm": 101.5
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 3.99,
        "rainfallMm": 31.3
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 4.76,
        "rainfallMm": 0.0
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 4.26,
        "rainfallMm": 148.4
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 3.49,
        "rainfallMm": 149.1
      }
    ]
  },
  {
    "id": "W06364",
    "name": "Well W06364 (Shimoga)",
    "location": "Shimoga District",
    "depthTotalMeters": 15.9,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 13.625,
    "longitude": 75.125,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 9.29,
        "rainfallMm": 1.1
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 12.07,
        "rainfallMm": 51.2
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 4.37,
        "rainfallMm": 411.9
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 7.71,
        "rainfallMm": 9.2
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 10.77,
        "rainfallMm": 0.1
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 2.77,
        "rainfallMm": 126.1
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 3.44,
        "rainfallMm": 464.2
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 7.57,
        "rainfallMm": 58.2
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 8.94,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 11.23,
        "rainfallMm": 25.7
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 4.97,
        "rainfallMm": 653.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 7.48,
        "rainfallMm": 31.1
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 8.81,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 11.35,
        "rainfallMm": 43.7
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 5.12,
        "rainfallMm": 642.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 8.07,
        "rainfallMm": 7.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 9.99,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 12.24,
        "rainfallMm": 103.5
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 4.82,
        "rainfallMm": 213.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 7.53,
        "rainfallMm": 84.9
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 9.03,
        "rainfallMm": 17.1
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 11.27,
        "rainfallMm": 87.2
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 5.07,
        "rainfallMm": 502.1
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 7.26,
        "rainfallMm": 176.9
      }
    ]
  },
  {
    "id": "W06358",
    "name": "Well W06358 (Shimoga)",
    "location": "Shimoga District",
    "depthTotalMeters": 6.2,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 13.9833,
    "longitude": 75.6889,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 2.14,
        "rainfallMm": 1.1
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 2.8,
        "rainfallMm": 51.2
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 1.35,
        "rainfallMm": 411.9
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 1.26,
        "rainfallMm": 9.2
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 2.2,
        "rainfallMm": 0.1
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 1.16,
        "rainfallMm": 464.2
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 1.29,
        "rainfallMm": 58.2
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 2.59,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 2.73,
        "rainfallMm": 25.7
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 1.2,
        "rainfallMm": 653.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 1.12,
        "rainfallMm": 31.1
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 2.77,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 2.3,
        "rainfallMm": 43.7
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 1.4,
        "rainfallMm": 642.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 1.27,
        "rainfallMm": 7.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 2.46,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 1.21,
        "rainfallMm": 103.5
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 4.75,
        "rainfallMm": 213.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 1.36,
        "rainfallMm": 84.9
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 1.7,
        "rainfallMm": 17.1
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 1.15,
        "rainfallMm": 87.2
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 0.8,
        "rainfallMm": 502.1
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 0.82,
        "rainfallMm": 176.9
      }
    ]
  },
  {
    "id": "W06369",
    "name": "Well W06369 (Tumkur)",
    "location": "Tumkur District",
    "depthTotalMeters": 29.2,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 13.0292,
    "longitude": 77.0333,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 16.48,
        "rainfallMm": 14.8
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 18.69,
        "rainfallMm": 95.7
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 17.54,
        "rainfallMm": 166.4
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 14.4,
        "rainfallMm": 69.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 16.12,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 17.69,
        "rainfallMm": 88.6
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 18.0,
        "rainfallMm": 18.8
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 20.0,
        "rainfallMm": 92.3
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 15.18,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 21.85,
        "rainfallMm": 122.8
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 22.21,
        "rainfallMm": 150.1
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 20.43,
        "rainfallMm": 12.7
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 7.18,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 22.3,
        "rainfallMm": 94.6
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 20.03,
        "rainfallMm": 26.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 21.07,
        "rainfallMm": 0.3
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 22.5,
        "rainfallMm": 117.5
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 21.6,
        "rainfallMm": 142.0
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 20.48,
        "rainfallMm": 45.6
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 20.97,
        "rainfallMm": 6.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 21.55,
        "rainfallMm": 114.9
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 22.09,
        "rainfallMm": 164.5
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 19.48,
        "rainfallMm": 179.5
      }
    ]
  },
  {
    "id": "W06380",
    "name": "Well W06380 (Tumkur)",
    "location": "Tumkur District",
    "depthTotalMeters": 37.2,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 13.5083,
    "longitude": 77.0167,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 20.91,
        "rainfallMm": 14.8
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 23.5,
        "rainfallMm": 95.7
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 23.22,
        "rainfallMm": 166.4
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 19.85,
        "rainfallMm": 69.7
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 24.56,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 20.28,
        "rainfallMm": 88.6
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 21.76,
        "rainfallMm": 18.8
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 26.2,
        "rainfallMm": 92.3
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 19.53,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 28.6,
        "rainfallMm": 122.8
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 13.2,
        "rainfallMm": 150.1
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 25.79,
        "rainfallMm": 12.7
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 21.11,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 26.17,
        "rainfallMm": 94.6
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 24.15,
        "rainfallMm": 216.8
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 19.53,
        "rainfallMm": 26.7
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 25.93,
        "rainfallMm": 0.3
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 21.08,
        "rainfallMm": 117.5
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 17.6,
        "rainfallMm": 142.0
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 15.25,
        "rainfallMm": 45.6
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 20.37,
        "rainfallMm": 6.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 8.99,
        "rainfallMm": 114.9
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 18.38,
        "rainfallMm": 164.5
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 7.6,
        "rainfallMm": 179.5
      }
    ]
  },
  {
    "id": "W06071",
    "name": "Well W06071 (Udupi)",
    "location": "Udupi District",
    "depthTotalMeters": 12.1,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 13.225,
    "longitude": 74.75,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 7.95,
        "rainfallMm": 1.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 8.9,
        "rainfallMm": 60.1
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 6.1,
        "rainfallMm": 804.4
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 6.95,
        "rainfallMm": 57.8
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 7.92,
        "rainfallMm": 1.5
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 8.65,
        "rainfallMm": 468.6
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 6.09,
        "rainfallMm": 967.6
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 6.61,
        "rainfallMm": 162.7
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 9.29,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 8.81,
        "rainfallMm": 94.2
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 5.5,
        "rainfallMm": 1116.2
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 7.25,
        "rainfallMm": 60.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 6.4,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 8.77,
        "rainfallMm": 55.7
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 4.89,
        "rainfallMm": 831.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 6.95,
        "rainfallMm": 20.8
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 7.22,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 8.89,
        "rainfallMm": 103.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 5.6,
        "rainfallMm": 713.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 6.64,
        "rainfallMm": 163.0
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 7.98,
        "rainfallMm": 14.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 8.68,
        "rainfallMm": 86.1
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 6.55,
        "rainfallMm": 911.0
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 6.03,
        "rainfallMm": 221.7
      }
    ]
  },
  {
    "id": "W06072",
    "name": "Well W06072 (Udupi)",
    "location": "Udupi District",
    "depthTotalMeters": 9.0,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 13.2375,
    "longitude": 74.7469,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 5.29,
        "rainfallMm": 1.7
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 6.9,
        "rainfallMm": 60.1
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 1.43,
        "rainfallMm": 804.4
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 3.09,
        "rainfallMm": 57.8
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 5.16,
        "rainfallMm": 1.5
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 5.65,
        "rainfallMm": 468.6
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 0.67,
        "rainfallMm": 967.6
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 2.23,
        "rainfallMm": 162.7
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 3.78,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 5.5,
        "rainfallMm": 94.2
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 1.09,
        "rainfallMm": 1116.2
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 1.83,
        "rainfallMm": 60.2
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 3.27,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 5.27,
        "rainfallMm": 55.7
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 2.53,
        "rainfallMm": 831.2
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 3.63,
        "rainfallMm": 20.8
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 3.85,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 6.42,
        "rainfallMm": 103.3
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 2.15,
        "rainfallMm": 713.6
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 3.76,
        "rainfallMm": 163.0
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 5.0,
        "rainfallMm": 14.6
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 6.38,
        "rainfallMm": 86.1
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 2.32,
        "rainfallMm": 911.0
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 2.0,
        "rainfallMm": 221.7
      }
    ]
  },
  {
    "id": "W06395",
    "name": "Well W06395 (Uttara Kannada)",
    "location": "Uttara Kannada District",
    "depthTotalMeters": 16.2,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 14.8083,
    "longitude": 74.8917,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 9.6,
        "rainfallMm": 1.1
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 12.14,
        "rainfallMm": 32.7
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 1.24,
        "rainfallMm": 493.1
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 3.43,
        "rainfallMm": 6.0
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 10.81,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 10.14,
        "rainfallMm": 319.7
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 0.74,
        "rainfallMm": 784.4
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 5.84,
        "rainfallMm": 8.4
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 12.48,
        "rainfallMm": 83.1
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 2.64,
        "rainfallMm": 365.7
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 3.54,
        "rainfallMm": 113.0
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 9.56,
        "rainfallMm": 8.9
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 3.5,
        "rainfallMm": 195.0
      }
    ]
  },
  {
    "id": "W06086",
    "name": "Well W06086 (Uttara Kannada)",
    "location": "Uttara Kannada District",
    "depthTotalMeters": 18.6,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 15.0583,
    "longitude": 74.85,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 10.8,
        "rainfallMm": 1.1
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 14.2,
        "rainfallMm": 32.7
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 9.91,
        "rainfallMm": 6.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 14.3,
        "rainfallMm": 319.7
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 6.1,
        "rainfallMm": 784.4
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 9.55,
        "rainfallMm": 50.8
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 11.85,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 13.07,
        "rainfallMm": 62.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 5.66,
        "rainfallMm": 935.8
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 8.81,
        "rainfallMm": 28.4
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 11.23,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 11.92,
        "rainfallMm": 40.0
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 8.22,
        "rainfallMm": 831.9
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 10.9,
        "rainfallMm": 8.4
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 11.3,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 13.69,
        "rainfallMm": 83.1
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 9.1,
        "rainfallMm": 365.7
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 9.5,
        "rainfallMm": 113.0
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 12.5,
        "rainfallMm": 74.4
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 7.09,
        "rainfallMm": 555.2
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 6.86,
        "rainfallMm": 195.0
      }
    ]
  },
  {
    "id": "W05379",
    "name": "Well W05379 (Yadgir)",
    "location": "Yadgir District",
    "depthTotalMeters": 6.9,
    "aquiferType": "CGWB Bore Well Monitoring Network",
    "latitude": 16.7222,
    "longitude": 76.7028,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 0.1,
        "rainfallMm": 24.9
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 0.55,
        "rainfallMm": 21.3
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 0.29,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 0.68,
        "rainfallMm": 51.1
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 3.06,
        "rainfallMm": 23.9
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 0.4,
        "rainfallMm": 14.1
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 4.95,
        "rainfallMm": 5.1
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 1.47,
        "rainfallMm": 152.6
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 0.82,
        "rainfallMm": 16.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 0.76,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 5.32,
        "rainfallMm": 30.4
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 0.8,
        "rainfallMm": 198.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 1.27,
        "rainfallMm": 38.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 0.84,
        "rainfallMm": 7.8
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 4.7,
        "rainfallMm": 27.5
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 1.75,
        "rainfallMm": 245.6
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 0.17,
        "rainfallMm": 45.1
      }
    ]
  },
  {
    "id": "W05601",
    "name": "Well W05601 (Yadgir)",
    "location": "Yadgir District",
    "depthTotalMeters": 5.3,
    "aquiferType": "CGWB Dug Well Monitoring Network",
    "latitude": 16.7417,
    "longitude": 76.85,
    "records": [
      {
        "date": "2005-01",
        "waterLevelDepthM": 2.2,
        "rainfallMm": 24.9
      },
      {
        "date": "2005-05",
        "waterLevelDepthM": 2.55,
        "rainfallMm": 21.3
      },
      {
        "date": "2005-08",
        "waterLevelDepthM": 2.25,
        "rainfallMm": 138.6
      },
      {
        "date": "2005-11",
        "waterLevelDepthM": 4.04,
        "rainfallMm": 1.1
      },
      {
        "date": "2006-01",
        "waterLevelDepthM": 2.13,
        "rainfallMm": 0.0
      },
      {
        "date": "2006-05",
        "waterLevelDepthM": 2.4,
        "rainfallMm": 85.9
      },
      {
        "date": "2006-08",
        "waterLevelDepthM": 3.44,
        "rainfallMm": 51.1
      },
      {
        "date": "2006-11",
        "waterLevelDepthM": 2.27,
        "rainfallMm": 32.3
      },
      {
        "date": "2007-01",
        "waterLevelDepthM": 2.76,
        "rainfallMm": 0.0
      },
      {
        "date": "2007-05",
        "waterLevelDepthM": 3.11,
        "rainfallMm": 23.9
      },
      {
        "date": "2007-08",
        "waterLevelDepthM": 1.97,
        "rainfallMm": 149.3
      },
      {
        "date": "2007-11",
        "waterLevelDepthM": 1.75,
        "rainfallMm": 14.1
      },
      {
        "date": "2008-01",
        "waterLevelDepthM": 1.95,
        "rainfallMm": 0.0
      },
      {
        "date": "2008-05",
        "waterLevelDepthM": 2.53,
        "rainfallMm": 5.1
      },
      {
        "date": "2008-08",
        "waterLevelDepthM": 1.97,
        "rainfallMm": 152.6
      },
      {
        "date": "2008-11",
        "waterLevelDepthM": 1.86,
        "rainfallMm": 16.3
      },
      {
        "date": "2009-01",
        "waterLevelDepthM": 2.35,
        "rainfallMm": 0.0
      },
      {
        "date": "2009-05",
        "waterLevelDepthM": 3.5,
        "rainfallMm": 30.4
      },
      {
        "date": "2009-08",
        "waterLevelDepthM": 3.94,
        "rainfallMm": 198.9
      },
      {
        "date": "2009-11",
        "waterLevelDepthM": 2.02,
        "rainfallMm": 38.8
      },
      {
        "date": "2010-01",
        "waterLevelDepthM": 2.27,
        "rainfallMm": 7.8
      },
      {
        "date": "2010-05",
        "waterLevelDepthM": 3.49,
        "rainfallMm": 27.5
      },
      {
        "date": "2010-08",
        "waterLevelDepthM": 1.56,
        "rainfallMm": 245.6
      },
      {
        "date": "2010-11",
        "waterLevelDepthM": 1.3,
        "rainfallMm": 45.1
      }
    ]
  }
];

// RECHARGE STRUCTURES INVENTORY:
// Official Rule: Only real data from official databases is allowed.
// Note: While district aggregate counts exist under Jal Shakti Abhiyan, micro-level geotagged structure-by-structure
// coordinates (latitude/longitude and installation year) are not published in open government databases for these districts.
// Per project rules, we do not fabricate dummy coordinates; this is reported as missing/unavailable in open data.
export const OFFICIAL_RECHARGE_STRUCTURES: RechargeStructure[] = [];

// Aliases for compatibility
export const SAMPLE_WELLS = OFFICIAL_WELLS;
export const SAMPLE_RECHARGE_STRUCTURES = OFFICIAL_RECHARGE_STRUCTURES;
export const SAMPLE_LOCATIONS = STUDY_LOCATIONS;
