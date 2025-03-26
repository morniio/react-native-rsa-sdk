import { useState } from 'react';
import {
  Image,
  type ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ViewStyle,
} from 'react-native';
import { type Asset, launchImageLibrary } from 'react-native-image-picker';
import type { StyleProp } from 'react-native/Libraries/StyleSheet/StyleSheet';

interface UploadImageProps {
  onImageSelect: (asset: Asset) => void;
  uri?: string;
  disabled?: boolean;
  label?: string;
  style?: StyleProp<ViewStyle>;
}

const UploadImage = (props: UploadImageProps) => {
  const { uri, onImageSelect, disabled, label, style } = props;
  const preSource = uri ? { uri } : undefined;
  const [source, setSource] = useState<ImageSourcePropType | undefined>(
    preSource
  );

  const handleSelectImage = () => {
    launchImageLibrary({ mediaType: 'photo' }, (response) => {
      if (!response.didCancel && !response.errorCode && response.assets?.[0]) {
        onImageSelect(response.assets[0]);
        setSource({ uri: response.assets[0].uri });
      }
    });
  };

  return (
    <TouchableOpacity disabled={disabled} onPress={handleSelectImage}>
      <View style={[styles.attachImageView, style]}>
        {label ? (
          <View>
            <Text style={styles.attachImageLabel}>{label}</Text>
          </View>
        ) : null}
        <View style={styles.attachImageIconContainer}>
          {source ? (
            <Image source={source} style={styles.imageThumb} />
          ) : (
            <Text style={styles.plus}>+</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  attachImageView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attachImageLabel: {
    color: 'black',
    fontSize: 16,
  },
  attachImageSub: {
    color: 'gray',
    fontSize: 14,
  },
  attachImageIconContainer: {
    borderRadius: 5,
    borderWidth: 2,
    borderColor: 'gray',
    borderStyle: 'dotted',
    width: 115,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageThumb: {
    width: '100%',
    height: '100%',
  },
  cameraIcon: {
    width: 34,
    height: 34,
  },
  cameraPlusIcon: {
    width: 19,
    height: 19,
    position: 'absolute',
    top: -14,
    left: 4,
  },
  plus: {
    fontSize: 20,
  },
});

export default UploadImage;
