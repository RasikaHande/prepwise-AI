import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';

const CompanyPrepScreen = () => {
  const [search, setSearch] = useState('');
  const [selectedCompany, setSelectedCompany] =
    useState(null);

  const companies = [
    {
      id: '1',
      name: 'TCS',
      package: '3.5 - 7 LPA',
      status: 'Hiring',
      skills: [
        'Java',
        'DBMS',
        'OOP',
        'Aptitude',
      ],
      rounds: [
        'Aptitude',
        'Technical',
        'HR',
      ],
    },
    {
      id: '2',
      name: 'Infosys',
      package: '3.6 - 8 LPA',
      status: 'Hiring',
      skills: [
        'JavaScript',
        'DBMS',
        'OS',
      ],
      rounds: [
        'Aptitude',
        'Technical',
        'HR',
      ],
    },
    {
      id: '3',
      name: 'Wipro',
      package: '3.5 - 6 LPA',
      status: 'Open',
      skills: [
        'Java',
        'SQL',
        'Reasoning',
      ],
      rounds: [
        'Aptitude',
        'Coding',
        'HR',
      ],
    },
    {
      id: '4',
      name: 'Accenture',
      package: '4 - 8.5 LPA',
      status: 'Hiring',
      skills: [
        'React',
        'JavaScript',
        'DBMS',
      ],
      rounds: [
        'Aptitude',
        'Technical',
        'HR',
      ],
    },
    {
      id: '5',
      name: 'Capgemini',
      package: '4 - 7.5 LPA',
      status: 'Hiring',
      skills: [
        'SQL',
        'Java',
        'Networking',
      ],
      rounds: [
        'Aptitude',
        'Technical',
        'HR',
      ],
    },
  ];

  const filteredCompanies =
    companies.filter((company) =>
      company.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        🏢 Company Preparation
      </Text>

      <Text style={styles.subtitle}>
        Prepare for top IT companies
      </Text>

      {/* Search */}
      <TextInput
        placeholder="Search Company..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      {/* Company List */}
      <FlatList
        data={filteredCompanies}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.companyCard}
            onPress={() =>
              setSelectedCompany(item)
            }
          >
            <View>
              <Text style={styles.companyName}>
                {item.name}
              </Text>

              <Text style={styles.package}>
                💰 {item.package}
              </Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {item.status}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Modal */}
      <Modal
        visible={selectedCompany !== null}
        animationType="slide"
        transparent
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView>
              <Text style={styles.modalTitle}>
                {selectedCompany?.name}
              </Text>

              <Text style={styles.modalLabel}>
                Package
              </Text>

              <Text style={styles.modalValue}>
                {selectedCompany?.package}
              </Text>

              <Text style={styles.modalLabel}>
                Required Skills
              </Text>

              {selectedCompany?.skills.map(
                (skill, index) => (
                  <Text
                    key={index}
                    style={styles.listItem}
                  >
                    • {skill}
                  </Text>
                )
              )}

              <Text style={styles.modalLabel}>
                Interview Rounds
              </Text>

              {selectedCompany?.rounds.map(
                (round, index) => (
                  <Text
                    key={index}
                    style={styles.listItem}
                  >
                    • {round}
                  </Text>
                )
              )}

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() =>
                  setSelectedCompany(null)
                }
              >
                <Text style={styles.closeText}>
                  Close
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CompanyPrepScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitle: {
    color: '#6B7280',
    marginTop: 5,
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    height: 55,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  companyCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  companyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },

  package: {
    marginTop: 5,
    color: '#6B7280',
  },

  badge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    color: '#166534',
    fontWeight: '600',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor:
      'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },

  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },

  modalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#111827',
  },

  modalLabel: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4F46E5',
  },

  modalValue: {
    marginTop: 5,
    color: '#374151',
  },

  listItem: {
    marginTop: 8,
    color: '#374151',
  },

  closeBtn: {
    backgroundColor: '#4F46E5',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },

  closeText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});