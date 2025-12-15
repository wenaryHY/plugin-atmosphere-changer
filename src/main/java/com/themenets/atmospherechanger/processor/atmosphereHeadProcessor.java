package com.themenets.atmospherechanger.processor;

import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Component;
import org.thymeleaf.context.ITemplateContext;
import org.thymeleaf.model.IModel;
import org.thymeleaf.model.IModelFactory;
import org.thymeleaf.processor.element.IElementModelStructureHandler;
import reactor.core.publisher.Mono;
import com.themenets.atmospherechanger.service.AtmosphereSetting;
import com.themenets.atmospherechanger.service.AtmosphereSettingService;
import run.halo.app.theme.dialect.TemplateHeadProcessor;

@Component
@Primary // 避免多实例时注入歧义
public class atmosphereHeadProcessor implements TemplateHeadProcessor {

    private final AtmosphereSettingService settingService;
    private static final String PLUGIN_NAME = "atmosphere-changer";// 必须与 plugin.yaml metadata.name 保持一致

    public atmosphereHeadProcessor(AtmosphereSettingService settingService) {
        this.settingService = settingService;
    }

    @Override
    public Mono<Void> process(ITemplateContext context, IModel model, IElementModelStructureHandler structureHandler) {
        return Mono.fromRunnable(() -> {
            AtmosphereSetting setting = settingService.getSetting();
            if (!setting.enabled()) {
                return;
            }

            String effectType = setting.effectType();
            String assetPrefix = "/plugins/" + PLUGIN_NAME + "/assets/" + "static/";

            IModelFactory factory = context.getModelFactory();
            String injectHtml = null;

            switch (effectType) {
                case "gray" -> injectHtml = "<link rel=\"stylesheet\" href=\"" + assetPrefix + "gray.css\" />";
                case "lantern" -> injectHtml = "<script defer src=\"" + assetPrefix + "lantern.js\"></script>";
                case "love" -> injectHtml = "<script defer src=\"" + assetPrefix + "love.js\"></script>";
                case "snow" -> injectHtml = "<script defer src=\"" + assetPrefix + "snow.js\"></script>";
                case "mid-autumn" -> injectHtml = "<script defer src=\"" + assetPrefix + "mid-autumn.js\"></script>";
                case "halloween" -> injectHtml = "<script defer src=\"" + assetPrefix + "halloween.js\"></script>";
                default -> { /* 未匹配到则不注入 */ }
            }

            if (injectHtml != null) {
                // 直接解析字符串为 model，避免方法签名差异导致编译问题
                IModel injectModel = factory.parse(context.getTemplateData(), injectHtml);
                model.addModel(injectModel);
            }
        });
    }
}
