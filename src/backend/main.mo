import OutCall "http-outcalls/outcall";

actor {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Direct use of the updated vehicle info API endpoint, appending the registration value.
  public func fetchVehicleInfo(reg : Text) : async Text {
    await OutCall.httpGetRequest("https://vehicle-number-info.snipy-owner.workers.dev/?reg=" # reg, [], transform);
  };
};
