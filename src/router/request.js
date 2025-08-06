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

  static getScenicSpot() {
    return instance({
      method: "get",
      url: "/Scenic_Spot",
    });
  }

}
