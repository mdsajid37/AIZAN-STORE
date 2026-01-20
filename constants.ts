
import { Product } from './types';

export const STORE_NAME = "AIZAN STORE";

export const COVER_PHOTO = "https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/471555278_122098933598707947_4875125016891585956_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=109&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeE35jWtT7KFAd4B9CSWNXYP0Vnzsyn5aEvRWfOzKfloS4xIHuO-GWjGqUK2j6kAu5yH0qJ2xjLLtidqhVJQ3gDG&_nc_ohc=i_ae3Egc1MUQ7kNvwH-wBbd&_nc_oc=AdlHxmkXivSsdgX7ozB5ndv9DVzzcmXTIlTEJlEcAp4iC1um2vwQvy4ChhPksBsHgf4&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=xF8-g3XAkIwgkD0_hDt3Yw&oh=00_Afr2xmnOa1jGW_SgBd8WkmE3t0qXwe23GtuVreHVg2B-Gw&oe=6975129D";

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Exquisite Noir',
    brand: 'Aizan Luxury',
    price: 12500,
    category: 'Perfume',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/584959103_122154659480707947_6602247507596975542_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHCWCUPRjO0tBB2wBt0wKXy-G9t2BLhuYn4b23YEuG5iUL6aJoHv-sdre7ZzoTOs3EekZ81OHLHxilJ3XsFWKtp&_nc_ohc=CDtCU6qEHbUQ7kNvwHHI2ha&_nc_oc=AdlM_QGxVVt5PmQbEb1ydb_eHJwmj-_2zz6oSO1_-Wd-cwQUFIfbUUknHgCJrPHDXcI&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=ngHJYrPfrLWEe93yHn_3EQ&oh=00_AfrHf8-phHDEd7ryhhuKnXYonwSLHMktyf-UUDdLxYQxpA&oe=69750800',
    description: 'A deep, mysterious fragrance with notes of oud and amber.'
  },
  {
    id: '2',
    name: 'Floral Symphony',
    brand: 'Radiance',
    price: 8900,
    category: 'Perfume',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/575183494_122153508302707947_7825899299071146750_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeExEEzXg-r58iPJWMaGwr0Ep7oAQwdZ2ZGnugBDB1nZkYtzytt1zl7NtRhs4ZwlYHqGi8x1Zn2mUSvtxYyVSavJ&_nc_ohc=Rc64FepjxxoQ7kNvwFXBAak&_nc_oc=AdknBXNF0UZ6fY8CjutM3XPr6pGr2LPU3tiz836plhMhSsKc30wE5NHPU8cI798wpe0&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=GhTqSqFm1LexjekcD0uSOA&oh=00_AfoKYzbqz3wszUkfrfJbxQhdmSvQy2SVhlzE7FVqqw-Y5g&oe=6975112D',
    description: 'Fresh blooming jasmine paired with rare white musk.'
  },
  {
    id: '3',
    name: 'Silk Skin Serum',
    brand: 'Aizan Beauty',
    price: 4500,
    category: 'Skincare',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/536529030_122146633766707947_1592377305880535155_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEwpHILt2GgUYWdn6BkoGMv2cmFSj2sd27ZyYVKPax3bmgX16MyfuxlxhRGU02wqJZqpDEnxGfeKg90fOakbax_&_nc_ohc=RPNHPTrwU5sQ7kNvwFaA_FQ&_nc_oc=AdmuOvcZ0mFroUA0FwEPQ87ky_9CY9yAjw6Fm9V1BWFKRKigqp3Cm-6o911Y2bID6Gw&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=MyKA4RouNVKRNrAGtI4Uug&oh=00_AfpzsL32fVZzCwRpmH6OTpUzfxHWFB62mzO8SmhCTKbjng&oe=69750273',
    description: 'Instant hydration for a luminous, smooth complexion.'
  },
  {
    id: '4',
    name: 'Golden Hour Glow',
    brand: 'Aizan Beauty',
    price: 6700,
    category: 'Makeup',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/532125794_122146087676707947_553529298951634671_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEAW2Xb--nHE_fW23at7lmTRl5EwIb8O5NGXkTAhvw7k20a3sNRAuCBkdNrJptFG7ajGKKF8hCfFpSLPsRikuQ2&_nc_ohc=Y0ThxtN3E-4Q7kNvwHnAvL2&_nc_oc=Adl_cqstWi5BT14vew4hgldTMCDr-6mvLTXbMBSZb3Uf2D7HaXQYbtLRC256L45LxVo&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=4II1OO4MNPLPDdhQGJyioQ&oh=00_AfqDm3kd3vhKp6lJo5Zu9sXbZ18226FtSyq_yfJ1zAR2Hg&oe=6975144A',
    description: 'The ultimate highlighter for a natural sun-kissed finish.'
  },
  {
    id: '5',
    name: 'Mystic Garden',
    brand: 'Essence',
    price: 11200,
    category: 'Perfume',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/484088261_122120186534707947_3483471330866936905_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEJXBAJ8ytJ9D16N6U8pJWvNqtGsuG8cRY2q0ay4bxxFmuxNA1t9n5PNZPLsLCVyFK1y_eT8qySPsgPw3_mx2dE&_nc_ohc=pGIx25cEyHoQ7kNvwHUMovW&_nc_oc=Adliptt9hetWhM89F9ls04fVPhZWq_OORibOcOER387JfPjwKdgp1zyb00YoZEToenc&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=H-1RyhUBcm3rOXQyqBr1bA&oh=00_Afq4lTCH9bZZPwgEZGJTNzyMPlFgbs0qkaYnm4jeq3pZKw&oe=69751C36',
    description: 'Enchanting floral notes with a hint of spicy vanilla.'
  },
  {
    id: '6',
    name: 'Velvet Rose',
    brand: 'Aizan Luxury',
    price: 9500,
    category: 'Perfume',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/481817113_122118446006707947_6342876815772164654_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=105&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHXnTCcAOts52TcUHrQ8J8a5o3GcV_rKhTmjcZxX-sqFLBfeOE0G0f4q7J3s3PPNzIKal5d0-eyRp8KzUF5hBOa&_nc_ohc=sRpLJFvldDIQ7kNvwHnJZmr&_nc_oc=AdlusaJowBvfHZ6TJ714DEPH_accVpp8OTskaN27sc4G6bJpncAEAHANyPHHdgykLyE&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=dPlWhxbfGtGXaOr1IrAeIA&oh=00_AfrvtrcYGDP7B9yRHKmM59pf1AUENlLSE8cjWh6BXYid3g&oe=6974FE3D',
    description: 'A timeless rose scent reimagined for the modern connoisseur.'
  },
  {
    id: '7',
    name: 'Aqua Marine',
    brand: 'Freshness',
    price: 7200,
    category: 'Body Care',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/481178751_122118445976707947_1432827961013015820_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeG4DIyv5zqbFJ7_ke795Pc4weHFS4MCdTLB4cVLgwJ1MvgvXZfUdNGALixECLlzmBlL1AuPjZE0G8Uh0RQYWvIM&_nc_ohc=whVphl1puWcQ7kNvwHbKTlB&_nc_oc=AdliOUW2wwufK5DfvBwE9Rm4v-sA8AsAqB_36I6xyTqLDmdinaGn1-tQtUbWxkpN-z4&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=Oe8q_Aq8bv6L2bxWq2oPQg&oh=00_AfofDiregwsSCWfLo-p1vX-dpCQNOS8l1gU1sbuXPdFVWw&oe=69750542',
    description: 'Refreshing sea breeze in a luxury fragrance bottle.'
  },
  {
    id: '8',
    name: 'Emerald Dew',
    brand: 'Naturals',
    price: 13500,
    category: 'Perfume',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/481825651_122118445886707947_6070464755896990375_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHgYeIl4KPVfQVZw8hCYrVQc8rJQpK5EhdzyslCkrkSF8v8TxFrIrbDgAv3bJvHA1crLyrK26BYpF1Nyrs52Kk8&_nc_ohc=46TScI9mjuUQ7kNvwHY6PT2&_nc_oc=Admtv8RkHXO80PuKmEhLW1hjVknJw0Wec9BJd7mv8akkznFVkWHSYrczAyyH-wggfSI&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=SO5h7ptE1wYnygA56sXphw&oh=00_AfqPZ0wC0F-l7z63m6IWofik1EQhSvkURL0bhzD_HXjHGw&oe=697525E4',
    description: 'Luxurious notes of vetiver and rare green herbs.'
  },
  {
    id: '9',
    name: 'Midnight Bloom',
    brand: 'Aizan Luxury',
    price: 14800,
    category: 'Perfume',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/482016668_122118445016707947_8134767321191541159_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFu_VjMIxY0JLUWE5Evf-efPUt9Q-XOOBE9S31D5c44EQORGxCFVQ8p19UkJmPfY2DaN1RolkywCOmiwufMSL-J&_nc_ohc=2j1C76ezabEQ7kNvwGBNEhE&_nc_oc=AdmTCDo5GIMrDmSra8OP3AIbN_fMEVz23kwkHjAyTZNNO7AG8FD_1uOHzzOQWfszppk&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=L71GEVqKorpCZcFl38FrtA&oh=00_Afod4LRPgWur8gRYeAx4brdd7eYCLHuaPksA4AEQ7PeQxQ&oe=6975108F',
    description: 'An intense evening fragrance that commands attention.'
  },
  {
    id: '10',
    name: 'Classic Gold',
    brand: 'Heritage',
    price: 10500,
    category: 'Perfume',
    image: 'https://scontent.fcgp17-1.fna.fbcdn.net/v/t39.30808-6/481239623_122118444980707947_5989318391185677596_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEqR9m-0TGHFAjXoj4joJbadYfg90MhEhB1h-D3QyESEF26gZhXN3dCa5EsihYax3_k_mrUaQHT8wUhv_ARYuB_&_nc_ohc=U50aF0o_QRUQ7kNvwHiWaGI&_nc_oc=AdkFij7GEdKwnUJpfe3quQpsN9M8lUNg1ni-Gy_XgpUqrcs69ZvjrD-UkVVZ_JTADuw&_nc_zt=23&_nc_ht=scontent.fcgp17-1.fna&_nc_gid=EKYPb7b4Os3G1ylRRmSbIg&oh=00_AfomwQkm-UUmhbKYDdH99KLb1wuk0uL-brCy6RBLbnJWBA&oe=69751751',
    description: 'Warm, golden, and timelessly elegant.'
  }
];
