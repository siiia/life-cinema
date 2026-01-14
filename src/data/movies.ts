import type { Movie } from './types'

/**
 * 20部经典电影数据
 */
export const movies: Movie[] = [
  {
    id: 1,
    title: '楚门的世界',
    titleEn: 'The Truman Show',
    poster: 'https://picsum.photos/seed/truman/300/450',
    rating: 9.3,
    destiny: {
      status: '像楚门一样，你感觉周围的一切都很虚假，你想逃离。',
      luckyAction: '向着海边跑',
      depressionIndex: 80
    }
  },
  {
    id: 2,
    title: '大话西游',
    titleEn: 'A Chinese Odyssey',
    poster: 'https://picsum.photos/seed/westjourney/300/450',
    rating: 9.2,
    destiny: {
      status: '你正站在爱情与责任的十字路口，内心充满矛盾。',
      luckyAction: '对喜欢的人说一句真心话',
      depressionIndex: 75
    }
  },
  {
    id: 3,
    title: '被嫌弃的松子的一生',
    titleEn: 'Memories of Matsuko',
    poster: 'https://picsum.photos/seed/matsuko/300/450',
    rating: 8.9,
    destiny: {
      status: '你总是在讨好别人，却忘了爱自己。',
      luckyAction: '今天只为自己做一件事',
      depressionIndex: 95
    }
  },
  {
    id: 4,
    title: '肖申克的救赎',
    titleEn: 'The Shawshank Redemption',
    poster: 'https://picsum.photos/seed/shawshank/300/450',
    rating: 9.7,
    destiny: {
      status: '你被困在某种牢笼里，但希望从未离开。',
      luckyAction: '写一封给未来自己的信',
      depressionIndex: 60
    }
  },
  {
    id: 5,
    title: '阿甘正传',
    titleEn: 'Forrest Gump',
    poster: 'https://picsum.photos/seed/forrestgump/300/450',
    rating: 9.5,
    destiny: {
      status: '你看起来傻傻的，但其实比谁都清醒。',
      luckyAction: '跑步，一直跑',
      depressionIndex: 40
    }
  },
  {
    id: 6,
    title: '千与千寻',
    titleEn: 'Spirited Away',
    poster: 'https://picsum.photos/seed/spiritedaway/300/450',
    rating: 9.4,
    destiny: {
      status: '你正在一个陌生的世界里寻找自己的名字。',
      luckyAction: '记住自己最初的梦想',
      depressionIndex: 55
    }
  },
  {
    id: 7,
    title: '霸王别姬',
    titleEn: 'Farewell My Concubine',
    poster: 'https://picsum.photos/seed/farewell/300/450',
    rating: 9.6,
    destiny: {
      status: '你入戏太深，分不清台上台下。',
      luckyAction: '卸下面具，做回自己',
      depressionIndex: 90
    }
  },
  {
    id: 8,
    title: '泰坦尼克号',
    titleEn: 'Titanic',
    poster: 'https://picsum.photos/seed/titanic/300/450',
    rating: 9.4,
    destiny: {
      status: '你正经历一场轰轰烈烈的感情，但结局未知。',
      luckyAction: '珍惜眼前人',
      depressionIndex: 70
    }
  },
  {
    id: 9,
    title: '搏击俱乐部',
    titleEn: 'Fight Club',
    poster: 'https://picsum.photos/seed/fightclub/300/450',
    rating: 9.0,
    destiny: {
      status: '你厌倦了消费主义的生活，想要打破一切。',
      luckyAction: '扔掉一件不需要的东西',
      depressionIndex: 85
    }
  },
  {
    id: 10,
    title: '盗梦空间',
    titleEn: 'Inception',
    poster: 'https://picsum.photos/seed/inception/300/450',
    rating: 9.3,
    destiny: {
      status: '你分不清现实和梦境，陀螺还在转。',
      luckyAction: '今晚做一个清醒梦',
      depressionIndex: 65
    }
  },
  {
    id: 11,
    title: '黑客帝国',
    titleEn: 'The Matrix',
    poster: 'https://picsum.photos/seed/matrix/300/450',
    rating: 9.1,
    destiny: {
      status: '你开始怀疑这个世界的真实性。',
      luckyAction: '选择红色药丸',
      depressionIndex: 75
    }
  },
  {
    id: 12,
    title: '蝴蝶效应',
    titleEn: 'The Butterfly Effect',
    poster: 'https://picsum.photos/seed/butterfly/300/450',
    rating: 8.8,
    destiny: {
      status: '你总想回到过去改变什么，但每次都更糟。',
      luckyAction: '接受现在的自己',
      depressionIndex: 88
    }
  },
  {
    id: 13,
    title: '海上钢琴师',
    titleEn: 'The Legend of 1900',
    poster: 'https://picsum.photos/seed/1900/300/450',
    rating: 9.3,
    destiny: {
      status: '你害怕踏出舒适区，宁愿留在自己的世界。',
      luckyAction: '今天尝试一件从未做过的事',
      depressionIndex: 78
    }
  },
  {
    id: 14,
    title: '天使爱美丽',
    titleEn: 'Amélie',
    poster: 'https://picsum.photos/seed/amelie/300/450',
    rating: 8.7,
    destiny: {
      status: '你喜欢默默帮助别人，却不敢追求自己的幸福。',
      luckyAction: '给陌生人一个微笑',
      depressionIndex: 45
    }
  },
  {
    id: 15,
    title: '情书',
    titleEn: 'Love Letter',
    poster: 'https://picsum.photos/seed/loveletter/300/450',
    rating: 8.9,
    destiny: {
      status: '你心里住着一个再也见不到的人。',
      luckyAction: '写一封不会寄出的信',
      depressionIndex: 82
    }
  },
  {
    id: 16,
    title: '重庆森林',
    titleEn: 'Chungking Express',
    poster: 'https://picsum.photos/seed/chungking/300/450',
    rating: 8.7,
    destiny: {
      status: '你在城市的霓虹灯下感到孤独。',
      luckyAction: '去便利店买一罐凤梨罐头',
      depressionIndex: 72
    }
  },
  {
    id: 17,
    title: '花样年华',
    titleEn: 'In the Mood for Love',
    poster: 'https://picsum.photos/seed/moodforlove/300/450',
    rating: 8.6,
    destiny: {
      status: '你和某人之间有一种说不清的暧昧。',
      luckyAction: '穿一件旗袍或复古衣服',
      depressionIndex: 68
    }
  },
  {
    id: 18,
    title: '东邪西毒',
    titleEn: 'Erta of Time',
    poster: 'https://picsum.photos/seed/ashestime/300/450',
    rating: 8.6,
    destiny: {
      status: '你用冷漠掩饰内心的脆弱。',
      luckyAction: '喝一杯醉生梦死',
      depressionIndex: 85
    }
  },
  {
    id: 19,
    title: '春光乍泄',
    titleEn: 'Happy Together',
    poster: 'https://picsum.photos/seed/happytogether/300/450',
    rating: 8.9,
    destiny: {
      status: '你想和某人重新开始，但不知道能不能。',
      luckyAction: '去看一次瀑布',
      depressionIndex: 80
    }
  },
  {
    id: 20,
    title: '一一',
    titleEn: 'Yi Yi',
    poster: 'https://picsum.photos/seed/yiyi/300/450',
    rating: 9.0,
    destiny: {
      status: '你开始思考人生的意义，感到迷茫又清醒。',
      luckyAction: '拍一张别人后脑勺的照片',
      depressionIndex: 70
    }
  }
]

/**
 * 从电影数组中随机选择一部电影
 * @returns 随机选中的电影
 */
export function getRandomMovie(): Movie {
  const randomIndex = Math.floor(Math.random() * movies.length)
  return movies[randomIndex]
}
