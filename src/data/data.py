import pandas as pd
import json


def generate_combined_data_from_json():
    """
    读取一个Excel文件(景区列表)和一个JSON文件(省级旅游经济数据)，
    进行处理和合并，最终生成综合的省级统计JSON。
    """
    # --- 文件路径变量 ---
    scenic_spots_excel_path = 'from whale.xls' # 5A景区列表Excel
    tourism_econ_json_path = '旅游情况.json'         # 省级旅游经济数据JSON
    
    simplified_output_path = 'final/public/景点数据.json'
    combined_stats_output_path = 'final/public/省份统计.json'

    # --- 1. 处理第一个文件：景区列表 ---
    try:
        df_scenic = pd.read_excel(scenic_spots_excel_path)
        # 直接使用pandas读取JSON文件到DataFrame
        df_tourism = pd.read_json(tourism_econ_json_path)
    except FileNotFoundError as e:
        print(f"错误：文件未找到 - {e}。请确保 '{scenic_spots_excel_path}' 和 '{tourism_econ_json_path}' 都存在。")
        return

    # 生成 `景点数据.json` (这部分逻辑不变)
    simplified_data_list = []
    for _, row in df_scenic.iterrows():
        simplified_data_list.append({
            "name": row.get('景区名'),
            "province": row.get('地区'),
            "level": row.get('景区等级'),
            "longitude": float(row.get('经度（WGS84坐标）', 0)),
            "latitude": float(row.get('纬度（WGS84坐标）', 0))
        })
    with open(simplified_output_path, 'w', encoding='utf-8') as f:
        json.dump(simplified_data_list, f, ensure_ascii=False, indent=4)
    print(f"'{simplified_output_path}' 生成成功！")

    # --- 2. 准备合并数据 ---
    
    # a) 从景区列表统计每个省份的景区数量
    #    我们重命名一下列名以方便后续合并
    province_spot_counts = df_scenic['地区'].value_counts().reset_index()
    province_spot_counts.columns = ['province', 'scenic_spot_count']
    
    # b) 旅游经济数据 df_tourism 已经从JSON加载完毕，其 'province' 列可直接用于合并

    # --- 3. 合并两个数据源 ---
    df_combined = pd.merge(df_tourism, province_spot_counts, on='province', how='outer')

    # 将合并后没有计数的省份的景区数填充为0
    df_combined['scenic_spot_count'] = df_combined['scenic_spot_count'].fillna(0).astype(int)
    
    # --- 4. 生成最终的综合统计JSON ---
    combined_stats_list = []
    total_spots = df_combined['scenic_spot_count'].sum()

    for _, row in df_combined.iterrows():
        percentage = round((row['scenic_spot_count'] / total_spots) * 100, 2) if total_spots > 0 else 0
        
        combined_stats_list.append({
            "province": row.get('province'),
            "tourist_arrivals": row.get('tourist_arrivals'),
            "tourism_revenue": row.get('tourism_revenue'),
            "per_capita_spending": row.get('per_capita_spending'),
            "notes": row.get('notes', ''),
            "scenic_spot_count": row.get('scenic_spot_count'),
            "scenic_spot_percentage": percentage
        })

    with open(combined_stats_output_path, 'w', encoding='utf-8') as f:
        json.dump(combined_stats_list, f, ensure_ascii=False, indent=4)
    print(f"'{combined_stats_output_path}' 生成成功！")


if __name__ == "__main__":
    generate_combined_data_from_json()