package com.themenets.atmospherechanger.service;

/**
 * 氛围插件的基础配置载体。
 */
public record AtmosphereSetting(boolean enabled, String effectType) {
    public static final String DEFAULT_EFFECT_TYPE = "snow";

    public static AtmosphereSetting defaultSetting() {
        return new AtmosphereSetting(false, DEFAULT_EFFECT_TYPE);
    }
}

