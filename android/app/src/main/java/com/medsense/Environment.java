package com.medsense.health.app;

import com.facebook.react.bridge.*;
import java.util.HashMap;
import java.util.Map;

public class Environment extends ReactContextBaseJavaModule {
    public Environment(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "EnvironmentModule";
    }

    @Override
    public Map<String, Object> getConstants() {
      final Map<String, Object> constants = new HashMap<>();
        constants.put("apiUrl", BuildConfig.API_URL);
        return constants;
    }
}
