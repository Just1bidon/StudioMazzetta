import localFont from 'next/font/local';

export const amita = localFont({
  src: [
    {
      path: '../fonts/Amita/Amita-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/Amita/Amita-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
});

export const amiko = localFont({
  src: [
    {
      path: '../fonts/Amiko/Amiko-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/Amiko/Amiko-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../fonts/Amiko/Amiko-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
});
