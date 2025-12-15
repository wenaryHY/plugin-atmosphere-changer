package com.themenets.atmospherechanger.service;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;
import run.halo.app.plugin.SettingFetcher;

import java.util.Map;

@Service
public class AtmosphereSettingService {

    private final @Lazy SettingFetcher settingFetcher;

    public AtmosphereSettingService(@Lazy SettingFetcher settingFetcher) {
        this.settingFetcher = settingFetcher;
    }

    public AtmosphereSetting getSetting() {
        if (settingFetcher == null) {
            return AtmosphereSetting.defaultSetting();
        }

        Map<String, JsonNode> configMap = settingFetcher.getValues();
        if (configMap == null || configMap.isEmpty()) {
            return AtmosphereSetting.defaultSetting();
        }

        JsonNode config = configMap.get("plugin-atmosphere-changer-setting");
        if (config == null || config.isNull()) {
            return AtmosphereSetting.defaultSetting();
        }

        boolean enabled = config.path("enabled").asBoolean(false);
        String effectType = config.path("effectType").asText(AtmosphereSetting.DEFAULT_EFFECT_TYPE);

        return new AtmosphereSetting(enabled, effectType);
    }
}

