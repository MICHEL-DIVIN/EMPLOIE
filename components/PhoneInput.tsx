import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { COUNTRY_DIAL_CODES } from '@/constants/countries';

export type PhoneInputProps = {
  value: string;
  onChangeValue: (text: string) => void;
  selectedCountryCode: string;
  onChangeCountryCode: (code: string) => void;
  showDropdown: boolean;
  onToggleDropdown: () => void;
};

export function PhoneInput({
  value,
  onChangeValue,
  selectedCountryCode,
  onChangeCountryCode,
  showDropdown,
  onToggleDropdown,
}: PhoneInputProps) {
  const selectedCountry =
    COUNTRY_DIAL_CODES.find((c) => c.code === selectedCountryCode) ?? COUNTRY_DIAL_CODES[0];

  return (
    <>
      <View style={styles.inputWrapper}>
        <TouchableOpacity
          style={styles.countrySelector}
          activeOpacity={0.8}
          onPress={onToggleDropdown}
        >
          <Text style={styles.flag}>{selectedCountry.flag}</Text>
          <Text style={styles.prefix}>{selectedCountry.dialCode}</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Numéro"
          placeholderTextColor="#777"
          keyboardType="phone-pad"
          value={value}
          onChangeText={onChangeValue}
        />
      </View>

      {showDropdown && (
        <View style={styles.countryDropdown}>
          <ScrollView style={{ maxHeight: 260 }}>
            {COUNTRY_DIAL_CODES.map((c) => (
              <TouchableOpacity
                key={c.code}
                style={styles.countryItem}
                onPress={() => onChangeCountryCode(c.code)}
              >
                <Text style={styles.countryItemText}>{c.flag}  {c.dialCode}  ·  {c.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#777',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 16,
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
    borderRightColor: '#555',
    borderRightWidth: 1,
    paddingRight: 10,
  },
  flag: {
    fontSize: 20,
    marginRight: 8,
  },
  prefix: {
    color: '#AAAAAA',
    fontSize: 16,
    marginRight: 0,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  countryDropdown: {
    marginTop: -8,
    marginBottom: 16,
    borderRadius: 10,
    backgroundColor: '#111',
    borderWidth: 1,
    borderColor: '#333',
    overflow: 'hidden',
  },
  countryItem: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  countryItemText: {
    color: '#E5E7EB',
    fontSize: 14,
  },
});
