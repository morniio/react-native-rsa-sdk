import { TouchableOpacity, Image, StyleSheet, Text, View } from 'react-native';
import type { Auction } from '../../../src/types/Auction';

const AuctionCard = ({ auction }: { auction: Auction }) => {
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={{
          uri: auction?.order?.featuredImage?.url,
        }}
      />
      <View style={styles.contentContainer}>
        <Text style={styles.carName}>{auction?.order?.vehicle?.title}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{`Price: ${auction?.start_value}`}</Text>
          <Text
            style={styles.price}
          >{`Total Bids: ${auction?.total_bids}`}</Text>
        </View>
        <TouchableOpacity style={styles.bidButton}>
          <Text style={styles.bidButtonText}>Bid Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AuctionCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E4E6E8',
    borderRadius: 10,
    overflow: 'hidden',
    boxShadow: `0 4 4 0 rgba(0, 0, 0, 0.10)`,
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  contentContainer: {
    padding: 15,
  },
  carName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#454551',
    paddingTop: 10,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  price: {
    fontSize: 14,
    color: '#9A9EA7',
  },
  bidButton: {
    backgroundColor: '#6B4A9C',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  bidButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
