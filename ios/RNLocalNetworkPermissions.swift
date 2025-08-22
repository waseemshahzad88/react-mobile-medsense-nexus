//
//  RNLocalNetworkPermissions.swift
//  Medsense
//
//  Created by Drew Pomerleau on 3/6/23.
//

import Foundation
import React

@objc(RNLocalNetworkPermissions)
class RNLocalNetworkPermissions: NSObject {

  @objc
  func checkLocalNetworkPermissions(_ resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
    if #available(iOS 14.0, *) {
      let localNetworkAuth = LocalNetworkAuthorization()
      localNetworkAuth.requestAuthorization { authorized in
        if authorized {
          resolver(true)
        } else {
          resolver(false)
        }
      }
    } else {
      resolver(false)
    }
  }
}
