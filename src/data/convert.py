import json

def convert_json_to_geojson(input_path, output_path):
    with open(input_path, 'r', encoding='utf-8') as f:
        source_data = json.load(f)
    
    # 这是 GeoJSON 的标准外壳结构
    geojson_structure = {
        "type": "FeatureCollection",
        "features": []
    }

    # 遍历原始数据中的每一个景点对象
    for spot in source_data:
        # 确保经纬度存在且是数字
        longitude = spot.get('longitude')
        latitude = spot.get('latitude')

        if isinstance(longitude, (int, float)) and isinstance(latitude, (int, float)):
            # 创建 geometry 部分
            geometry = {
                "type": "Point",
                "coordinates": [longitude, latitude] # GeoJSON 标准：[经度, 纬度]
            }

            # 创建 properties 部分，存放所有描述性信息
            properties = {
                "name": spot.get('name'),
                "province": spot.get('province'),
                "level": spot.get('level')
                # 你可以把其他所有非坐标字段都放在这里
            }

            # 组装成一个完整的 GeoJSON Feature
            feature = {
                "type": "Feature",
                "geometry": geometry,
                "properties": properties
            }

            # 将这个 feature 添加到 features 列表中
            geojson_structure['features'].append(feature)
        else:
            print(f"警告: 景点 '{spot.get('name')}' 的经纬度数据无效，已跳过。")
    
    # 将最终的 GeoJSON 对象写入文件
    print(f"正在写入到输出文件: {output_path}")
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(geojson_structure, f, indent=2, ensure_ascii=False)
    
    print("任务成功完成！")

# --- 程序入口 ---
if __name__ == "__main__":
    input_file = '景点数据.json'

    output_file = 'Scenic_Spot.json'
    convert_json_to_geojson(input_file, output_file)