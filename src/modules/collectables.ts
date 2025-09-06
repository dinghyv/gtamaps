import * as collectables_data from '../util/collectables_data'
import zones from '../data/zones.json'

export function get_treasure_chest_location(treasure_index: number): number {
  const locations = collectables_data.get_daily_collectible_locations()
  return locations.treasure_chests[treasure_index] || 0
}

function get_hidden_cache_location(cache_index: number): number {
  const locations = collectables_data.get_daily_collectible_locations()
  return locations.hidden_caches[cache_index] || 0
}

function get_shipwrecked_location(): number {
  const locations = collectables_data.get_daily_collectible_locations()
  return locations.shipwrecked || 0
} 

function get_buried_stash_location(stash_index: number): number {
  const locations = collectables_data.get_daily_collectible_locations()
  return locations.buried_stashes[stash_index] || 0
}

function get_skydive_location(skydive_index: number): number {
  const locations = collectables_data.get_daily_collectible_locations()
  return locations.skydives[skydive_index] || 0
}

function get_ls_tag_location(tag_index: number): number {
  const locations = collectables_data.get_daily_collectible_locations()
  return locations.ls_tags[tag_index] || 0
}

function get_dead_drop_location(drop_index: number): number {
  const locations = collectables_data.get_daily_collectible_locations()
  return locations.dead_drop?.[drop_index] || 0
}

export function create_treasure_chest_message(): string {
  let message = '-\n今日藏宝箱位置: '
  for (let i = 0; i <= 1; i++) {
    let loc = get_treasure_chest_location(i)
    if (i === 1) loc = loc - 1
    const info = zones.treasure_chests[loc]
    message += `#${loc + 1} `
  }
    message += '\n*位于佩里科岛'
  return message
}

export function create_hidden_cache_message(): string {
  let message = '上图为今日隐藏包裹图，使用图拉耳多声纳可以显示在地图上'
  return message
}



export function create_shipwrecked_message(): string {
  const loc = get_shipwrecked_location()
  const info = zones.shipwrecked[loc]
  return `-\n今日沉船位置: #${loc + 1} ${info.name}`
}

export function create_buried_stash_message(): string {
  let message = '-\n今日地下藏匿品位置：'
  for (let i = 0; i <= 1; i++) {
    const loc = get_buried_stash_location(i)
    const info = zones.buried_stashes[loc]
    message += `#${loc + 1} `
  }
  message += '\n*位于佩里科岛'
  return message
}


export function create_skydive_message(): string {
  let message = ''
  for (let i = 0; i <= 9; i++) {
    const loc = get_skydive_location(i)
    message += `- Skydive ${i + 1}: #${loc + 1}, ${zones.skydives[loc]}\n`
  }
  return message
}

export function create_ls_tag_message(): string {
  let message = '- \n今日LS涂鸦：\n'
  for (let i = 0; i <= 4; i++) {
    const loc = get_ls_tag_location(i)
    const info = zones.ls_tags[loc]
    message += `#${loc + 1} ${info.name}\n`
  }
  return message
}

export function create_dead_drop_message(): string {
  let message = '- \n杰拉德包裹位置（固定15个位置）：\n'
  // 杰拉德包裹不会随日期变化，直接显示所有位置
  for (let i = 0; i < zones.dead_drop.length; i++) {
    const info = zones.dead_drop[i]
    if (info && info.name) {
      message += `#${i + 1} ${info.name}\n`
    }
  }
  return message
}
export function get_treasure_chest_coord(): Array<{ x: number, y: number, name: string }> {
  const coords: Array<{ x: number, y: number, name: string }> = []
  for (let i = 0; i <= 1; i++) {
    let loc = get_treasure_chest_location(i)
    if (i === 1) loc = loc - 1
    const info = zones.treasure_chests[loc]
    if (info && info.x !== undefined && info.y !== undefined && info.name) {
      coords.push({ x: info.x, y: info.y, name: info.name })
    }
  }
  return coords
}

export function get_shipwrecked_coord(): Array<{ x: number, y: number, name: string }> {
  const loc = get_shipwrecked_location()
  const info = zones.shipwrecked[loc]
  if (info && info.x !== undefined && info.y !== undefined && info.name) {
    return [{ x: info.x, y: info.y, name: info.name }]
  }
  return []
}

export function get_buried_stash_coord(): Array<{ x: number, y: number, name: string }> {
  const coords: Array<{ x: number, y: number, name: string }> = []
  for (let i = 0; i <= 1; i++) {
    const loc = get_buried_stash_location(i)
    const info = zones.buried_stashes[loc]
    if (info && info.x !== undefined && info.y !== undefined && info.name) {
      coords.push({ x: info.x, y: info.y, name: info.name })
    }
  }
  return coords
}

export function get_ls_tag_coord(): Array<{ x: number, y: number, name: string }> {
  const coords: Array<{ x: number, y: number, name: string }> = []
  for (let i = 0; i <= 4; i++) {
    const loc = get_ls_tag_location(i)
    const info = zones.ls_tags[loc]
    if (info && info.x !== undefined && info.y !== undefined && info.name) {
      coords.push({ x: info.x, y: info.y, name: info.name })
    }
  }
  return coords
}

export function get_hidden_cache_coord(): Array<{ x: number, y: number, name: string }> {
  const coords: Array<{ x: number, y: number, name: string }> = []
  for (let i = 0; i <= 9; i++) {
    const loc = get_hidden_cache_location(i)
    const info = zones.hidden_caches[loc]
    if (info && info.x !== undefined && info.y !== undefined && info.name) {
      coords.push({ x: info.x, y: info.y, name: info.name })
    }
  }
  return coords
}

export function get_dead_drop_coord(): Array<{ x: number, y: number, name: string }> {
  const coords: Array<{ x: number, y: number, name: string }> = []
  // 杰拉德包裹不会随日期变化，直接显示所有15个位置
  for (let i = 0; i < zones.dead_drop.length; i++) {
    const info = zones.dead_drop[i]
    if (info && info.x !== undefined && info.y !== undefined && info.name) {
      coords.push({ x: info.x, y: info.y, name: info.name })
    }
  }
  return coords
}

export function get_skydive_coord(): Array<{ x: number, y: number, name: string }> {
  const coords: Array<{ x: number, y: number, name: string }> = []
  for (let i = 0; i <= 9; i++) {
    const loc = get_skydive_location(i)
    const info = zones.hidden_caches[loc]
    if (info && info.x !== undefined && info.y !== undefined && info.name) {
      coords.push({ x: info.x, y: info.y, name: info.name })
    }
  }
  return coords
}