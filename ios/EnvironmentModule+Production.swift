//
//  Environment+Production.swift
//  Medsense
//
//  Created by Drew Pomerleau on 8/18/23.
//

import Foundation
import Foundation
import UIKit

@objc(EnvironmentModule)
class EnvironmentModule: NSObject {

  @objc var methodQueue: DispatchQueue? {
    return DispatchQueue.main
  }
  
  @objc static func requiresMainQueueSetup() -> Bool {
    return true
  }

  @objc
  func constantsToExport() -> [String: Any]! {
    return [
      "apiUrl": "https://api.medsense.health/api"
    ]
  }
}


