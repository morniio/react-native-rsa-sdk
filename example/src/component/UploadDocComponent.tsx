import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import type { Asset } from 'react-native-image-picker';
import CameraView from './CameraView';
import UploadImage from './UploadImage';

interface UploadDocComponent {
  onSubmit: (images: { [key: string]: Asset }) => void;
  user: any;
}

const UploadDocComponent = ({ onSubmit }: UploadDocComponent) => {
  const buttonRef = useRef<any>(null);

  const [images, setImages] = useState<{ [key: string]: Asset }>({});

  const items = [
    {
      title: 'uploadDriverLicense',
      type: 'imageType',
      key: 'licenseImage',
    },
    {
      title: 'uploadNationalIdIqama',
      type: 'imageType',
      key: 'nationalEqamaImage',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{'pleaseUploadTheFollowingDocument'}</Text>
      {items.map((item, index) => {
        return (
          <View
            style={[
              styles.itemContainer,
              index === items.length - 1 ? { borderBottomWidth: 0 } : {},
            ]}
            key={item.title}
          >
            <View style={styles.textHolder}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemSubTitle}>{item.type}</Text>
            </View>
            <UploadImageInner
              keyItem={item.key}
              onUpload={(key, image) => {
                const data: { [key: string]: Asset } = { ...images };
                data[key] = image;
                setImages(data);
              }}
            />
          </View>
        );
      })}
      <View style={styles.empty} />
      <Button
        ref={buttonRef}
        title={'submit'}
        onPress={() => onSubmit(images)}
      />
    </View>
  );
};

interface UploadImageInnerMethod {
  getImage(): Asset | undefined;
}

interface UploadImageInnerProps {
  defaultImage?: string | null;
  onUpload: (key: string, image: Asset) => void;
  keyItem: string;
}

export const UploadImageInner = forwardRef<
  UploadImageInnerMethod,
  UploadImageInnerProps
>((props, ref) => {
  const [image, setImage] = useState<Asset | undefined>(
    props.defaultImage ? { uri: props.defaultImage } : undefined
  );

  const getImage = () => image;

  useImperativeHandle(ref, () => ({
    getImage,
  }));

  const renderCustom = (asset?: Asset | null) => (
    <CameraView
      uploadedImage={asset}
      style={styles.cameraView}
      hideTitle
      plusStyle={styles.plusStyle}
      cameraStyle={styles.camera}
    />
  );
  // @ts-ignore
  return (
    <UploadImage
      onImageSelect={(asset: Asset) => {
        setImage(asset);
        props.onUpload?.(props.keyItem, asset);
      }}
      // @ts-ignore
      imageUri={image}
      // @ts-ignore
      customView={(asset) => renderCustom(asset)}
    />
  );
});

UploadImageInner.displayName = 'UploadImageInner';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  title: {
    marginBottom: 20,
    color: 'black',
    fontSize: 16,
  },
  itemContainer: {
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16,
    marginBottom: 16,
  },
  textHolder: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    width: '70%',
    color: 'black',
    fontSize: 16,
    lineHeight: 24,
  },
  itemSubTitle: {
    width: '70%',
    fontSize: 14,
    lineHeight: 24,
  },
  cameraView: {
    width: 115,
    height: 70,
  },
  plusStyle: {
    width: 20,
    height: 20,
    top: 33,
  },
  camera: {
    width: 34,
    height: 34,
  },
  empty: {
    flex: 1,
  },
});
export default UploadDocComponent;
