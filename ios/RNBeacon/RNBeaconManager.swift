//
//  RNBeaconManager.swift
//  Medsense
//
//  Created by Drew Pomerleau on 2/12/23.
//

import Foundation
import CoreLocation
import CoreBluetooth

@objc(RNBeaconManager)
class RNBeaconManager: NSObject, CBPeripheralManagerDelegate {
  var peripheral: CBPeripheralManager?
  var peripheralData: NSMutableDictionary?

  
  func peripheralManagerDidUpdateState(_ peripheral: CBPeripheralManager) {
    guard peripheral.state == .poweredOn else {
      print("Device not powered on")
      return
    }
    
      let magicUUID = CBUUID(string: "E2C56DB5-DFFB-48D2-B060-D0F5A71096E0")
//
//    let region = createBeaconRegion()!

    let valueData = "S99999".data(using: .utf8)
     // 1. Create instance of CBMutableCharcateristic
//    let myChar1 = CBMutableCharacteristic(type: magicUUID, properties: [.notify, .write, .read], value: nil, permissions: [.readable, .writeable])
//    let myChar2 = CBMutableCharacteristic(type: magicUUID, properties: [.read], value: valueData, permissions: [.readable])
    // 2. Create instance of CBMutableService
    var service = magicUUID
//    let myService = CBMutableService(type: service, primary: true)    // 3. Add characteristics to the service
//    myService.characteristics = [myChar1, myChar2]    // 4. Add service to peripheralManager
//    peripheral.add(myService)    // 5. Start advertising


    var peripheralData = [CBAdvertisementDataServiceUUIDsKey:[service],
                             CBAdvertisementDataLocalNameKey: "S99999"] as [String : Any]
//    self.peripheralData = region.peripheralData(withMeasuredPower: nil)
//    guard let peripheralData = peripheralData else { return }
//    peripheralData.setValue("S99999", forKey: CBAdvertisementDataLocalNameKey)
//    peripheralData.setValue("4c0002150112233445566778899aabbccddeeff001020304c3", forKey: CBAdvertisementDataManufacturerDataKey)
    peripheral.startAdvertising(((peripheralData as NSDictionary) as! [String : Any]))
  }
  
  func createBeaconRegion() -> CLBeaconRegion? {
      let proximityUUID = UUID(uuidString:
                  "E2C56DB5-DFFB-48D2-B060-D0F5A71096E0")
      let major : CLBeaconMajorValue = 0
      let minor : CLBeaconMinorValue = 0
      let beaconID = "S99999"

      return CLBeaconRegion(proximityUUID: proximityUUID!,
                  major: major, minor: minor, identifier: beaconID)
  }
  
  @objc
  func resetHub() {
    peripheral = CBPeripheralManager(delegate: self, queue: nil)
  }
}
