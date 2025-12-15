const NodeMediaServer = require('node-media-server');

const config = {
  logType: 3,
  rtmp: {
    port: 1935,
    chunk_size: 60000,
    gop_cache: true,
    ping: 60,
    ping_timeout: 30,
  },
  http: {
    port: 3000, // WebSocket signaling & HLS serving
    allow_origin: '*',
    mediaroot:
      '/home/ziko_/Documents/files/my-projects/stream-verse/stream-verse-api/media',
  },
  webrtc: {
    port: 8000, // WebRTC UDP port
    ssl: false, // no SSL for local
  },
  trans: {
    ffmpeg: '/usr/bin/ffmpeg',
    tasks: [
      {
        app: 'live',
        hls: true,
        hlsFlags: '[hls_time=1:hls_list_size=3:hls_flags=delete_segments]',
      },
    ],
  },
};

const nms = new NodeMediaServer(config);
nms.run();
