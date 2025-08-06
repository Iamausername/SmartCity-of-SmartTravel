import instance from ".";

export class Request {
  static getFlyEnd() {
    return instance({
      method: "get",
      url: "/fly_end",
    });
  }

  static getFlyPath() {
    return instance({
      method: "get",
      url: "/fly_path",
    });
  }

  static getWuhanBridges() {
    return instance({
      method: "get",
      url: "/wuhan_bridge",
    });
  }

  static getWuhanBuildings() {
    return instance({
      method: "get",
      url: "/wuhan_Buildings",
    });
  }

  static getScenicSpot() {
    return instance({
      method: "get",
      url: "/Scenic_Spot",
    });
  }

  static getWuhanRoads() {
    return instance({
      method: "get",
      url: "/wuhan_roads",
    });
  }
}
