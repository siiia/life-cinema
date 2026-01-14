/**
 * 命运解读文案接口
 */
export interface DestinyText {
  status: string          // 当前状态描述
  luckyAction: string     // 今日幸运行为
  depressionIndex: number // 致郁指数 (0-100)
}

/**
 * 电影数据模型接口
 */
export interface Movie {
  id: number
  title: string           // 电影名称
  titleEn: string         // 英文名称
  poster: string          // 海报图片URL
  rating: number          // 豆瓣评分 (0-10)
  destiny: DestinyText    // 命运解读
}
