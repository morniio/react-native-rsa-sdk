# morni-auction-sdk

Auction sdk

## Installation

```sh
npm install morni-auction-sdk
```

## Usage


```js
import {
  getAuctions,
  getAuctionById,
  placeBid,
  getUser,
  updateUser,
  createTowingRequest,
  init,
} from 'morni-auction-sdk';

// ...
Init Function

  init({
    token: 'YOUR_TOKEN',
    baseUrl:
      'https://YOUR_BASE_URL/api/',
    language: 'ar' || 'en',
  });

// Calling Api

getAuctions({
  auction_type: 'active_auctions',
  expand: 'order.vehicle,order.featuredImage'
}).then((res) => {
  setAuctions(res.data);
});

```




## Contributing

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository and the development workflow.

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
