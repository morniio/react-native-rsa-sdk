import { useEffect, useState } from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  View,
  Platform,
} from 'react-native';
import {
  getAuctions,
  getAuctionById,
  placeBid,
  getUser,
  updateUser,
  createTowingRequest,
  init,
} from 'morni-auction-sdk';
import AuctionCard from './component/AuctionCard';
import type { Asset } from 'react-native-image-picker';
import { UploadImageInner } from './component/UploadDocComponent';
import UploadImage from './component/UploadImage';
import { prepareWiredPayment } from '../../src/services/Api';

export default function App() {
  const [auctions, setAuctions] = useState<any[]>([]);
  const [auction, setAuction] = useState<any>(null);
  const [placedBidAmount, setPlacedAmount] = useState<any>(null);
  const [userData, setUserData] = useState<any>(null);
  const [images, setImages] = useState<{ [key: string]: Asset }>({});
  const [wiredPaymentImage, setWiredPaymentImage] = useState<Asset | null>(
    null
  );
  const expand = 'order.vehicle,order.featuredImage';

  useEffect(() => {
    init({
      token: 'YOUR_TOKEN',
      baseUrl: 'YOUR_BASE_URL/api/',
      language: 'ar',
    });
  }, []);

  const handleAuctionList = () => {
    getAuctions({ auction_type: 'active_auctions', expand }).then((res) => {
      setAuctions(res.data);
      console.log('qqqqqqqqqq', res.data);
    });
  };

  const handleGetAuctionById = () => {
    getAuctionById({ id: 18919, expand }).then((res) => {
      setAuction(res.data);
    });
  };

  const handlePlaceBid = () => {
    placeBid({ auctionId: 29554, amount: 10010 }).then((res) => {
      setPlacedAmount(res.data.amount);
    });
  };

  const handleGetUser = () => {
    getUser().then((res) => {
      setUserData(res.data.user);
    });
  };

  const handleUpdateUser = () => {
    updateUser(userData.id, images).then((res) => {
      setUserData(res.data.user);
    });
  };

  const handleCreateTowing = () => {
    const data = {
      seller_order_id: 1985,
      lat: 24.65212,
      long: 46.8664,
      address: 'Amman',
      arrival_date: '2026-03-28 10:39:18',
    };
    createTowingRequest(data);
  };

  const handleWiredPayment = () => {
    const data = {
      auction_id: 18933,
      amount: 12040,
      category: 'vehicle_balance',
      command: 'PURCHASE',
    };
    // @ts-ignore
    prepareWiredPayment(data, wiredPaymentImage);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Auction Dashboard</Text>
      </View>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <TouchableOpacity style={styles.button} onPress={handleAuctionList}>
          <Text style={styles.buttonText}>Get Auctions List</Text>
        </TouchableOpacity>
        {auctions && auctions.length > 0
          ? auctions.map((item) => (
              <View style={styles.card} key={item.id}>
                <AuctionCard auction={item} />
              </View>
            ))
          : null}
        <TouchableOpacity style={styles.button} onPress={handleGetAuctionById}>
          <Text style={styles.buttonText}>Get Auction By ID</Text>
        </TouchableOpacity>
        {auction ? (
          <View style={styles.card}>
            <AuctionCard auction={auction} />
          </View>
        ) : null}

        <TouchableOpacity style={styles.button} onPress={handlePlaceBid}>
          <Text style={styles.buttonText}>Place Bid</Text>
        </TouchableOpacity>
        {placedBidAmount ? (
          <Text style={styles.infoText}>
            Placed Bid Amount: {placedBidAmount}
          </Text>
        ) : null}

        <TouchableOpacity style={styles.button} onPress={handleGetUser}>
          <Text style={styles.buttonText}>Get User</Text>
        </TouchableOpacity>
        {userData ? (
          <Text style={styles.infoText}>
            User: {userData.first_name} {userData.last_name}
          </Text>
        ) : null}

        <TouchableOpacity style={styles.button} onPress={handleCreateTowing}>
          <Text style={styles.buttonText}>Create Towing</Text>
        </TouchableOpacity>

        <View style={styles.imageContainer}>
          <UploadImageInner
            keyItem={'licenseImage'}
            onUpload={(key, image) => {
              const data: { [key: string]: Asset } = { ...images };
              data[key] = image;
              setImages(data);
            }}
          />
          <UploadImageInner
            keyItem={'nationalEqamaImage'}
            onUpload={(key, image) => {
              const data: { [key: string]: Asset } = { ...images };
              data[key] = image;
              setImages(data);
            }}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleUpdateUser}>
          <Text style={styles.buttonText}>Upload Profile Images</Text>
        </TouchableOpacity>
        <UploadImage
          onImageSelect={setWiredPaymentImage}
          style={styles.imageCenter}
        />
        <TouchableOpacity style={styles.button} onPress={handleWiredPayment}>
          <Text style={styles.buttonText}>Wired Payment</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDEDED',
    paddingTop: Platform.OS === 'ios' ? 0 : 40,
  },
  header: {
    backgroundColor: '#6B4A9C',
    paddingVertical: 20,
    alignItems: 'center',
  },
  headerText: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  contentContainer: {
    padding: 20,
  },
  button: {
    backgroundColor: '#6B4A9C',
    padding: 15,
    borderRadius: 8,
    marginVertical: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  infoText: {
    color: '#454551',
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 8,
  },
  card: {
    backgroundColor: '#FFF',
    borderColor: '#E4E6E8',
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    boxShadow: `0 4 4 0 rgba(0, 0, 0, 0.17)`,
  },
  imageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  imageCenter: {
    justifyContent: 'center',
  },
});
