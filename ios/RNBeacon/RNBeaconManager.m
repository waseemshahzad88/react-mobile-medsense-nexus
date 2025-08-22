//
//  RNBeaconManager.m
//  Medsense
//
//  Created by Drew Pomerleau on 2/12/23.
//

#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_REMAP_MODULE(RNBeaconManager, RNBeaconManager, NSObject)

- (dispatch_queue_t)methodQueue
{
    return dispatch_get_main_queue();
}

RCT_EXTERN_METHOD(resetHub)

@end
