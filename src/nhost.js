// import { NhostClient } from '@nhost/react';

// const nhost = new NhostClient({
//   backendUrl: process.env.REACT_APP_NHOST_BACKEND_URL
// });

// export default nhost;

import { NhostClient } from '@nhost/react'

const nhost = new NhostClient({
  subdomain: 'jloxbiqjgeyegfggkxes', // from your URL
  region: 'ap-south-1'
})

export default nhost
