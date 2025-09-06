// 简化后的车辆接口定义，只保留实际使用的字段
export interface LocalizedName {
  SimplifiedChinese: string;
  TraditionalChinese: string;
}

export interface Vehicle {
  Name: string;
  DisplayName: LocalizedName;
  ManufacturerDisplayName: LocalizedName;
  ImgUrl: string;
  isPurchaseable: number;
  MaxSpeed: number;
  Acceleration: number;
  MaxBraking: number;
  Agility: number;
  Class?: string;
  Seats?: number;
}

import vehiclesData from '../data/vehicles_simplified.json'
export const vehicles = vehiclesData as Vehicle[];