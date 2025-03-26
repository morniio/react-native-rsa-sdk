import type { Asset } from 'react-native-image-picker';
import { Image, StyleSheet, Text, View, type ViewStyle } from 'react-native';

interface CameraView {
  uploadedImage?: Asset | null;
  style?: ViewStyle;
  cameraStyle?: ViewStyle;
  plusStyle?: ViewStyle;
  hideTitle?: boolean;
}

const CameraView = ({ uploadedImage, style, hideTitle }: CameraView) => (
  <View style={[styles.attachImageView]}>
    {hideTitle ? null : <Text style={styles.attachImageText}>ssss </Text>}
    <View style={[styles.attachImageIconContainer, style]}>
      {uploadedImage ? (
        <Image source={{ uri: uploadedImage?.uri }} style={styles.imageThumb} />
      ) : (
        <Text>+</Text>
      )}
    </View>
  </View>
);

export default CameraView;

const styles = StyleSheet.create({
  attachImageView: {
    flexDirection: 'row',
  },
  attachImageText: {
    flex: 1,
  },
  attachImageIconContainer: {
    borderRadius: 5,
    borderWidth: 2,
    borderStyle: 'dotted',
    width: 100,
    height: 65,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageThumb: {
    width: '100%',
    height: '100%',
  },
  cameraIcon: {
    width: 34,
    height: 27,
  },
  cameraPlusIcon: {
    width: 16,
    height: 16,
    position: 'absolute',
    top: 30,
    right: 30,
  },
});
