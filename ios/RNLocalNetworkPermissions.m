//
//  RNLocalNetworkPermissions.m
//  Medsense
//
//  Created by Drew Pomerleau on 3/6/23.
//

#import <Foundation/Foundation.h>
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_REMAP_MODULE(RNLocalNetworkPermissions, RNLocalNetworkPermissions, NSObject)

- (dispatch_queue_t)methodQueue
{
    return dispatch_get_main_queue();
}

RCT_EXTERN_METHOD(checkLocalNetworkPermissions:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end
