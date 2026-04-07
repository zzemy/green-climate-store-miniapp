# 本地真实图片替换说明

当前 `public/photos/` 里的文件先用稳定占位图，避免外链失效。

后续你可以直接用自己的真实素材覆盖同名文件，不需要改代码。

## 目录

- `public/photos/home/hero-cover.*`
- `public/photos/products/`
- `public/photos/projects/`

## 商品图片文件名

- `carbon-trace-canvas-bag`
- `climate-action-tumbler`
- `earth-breath-aroma-box`
- `city-cycling-reflector-sticker`
- `forest-symbiosis-notebook`
- `zero-waste-gift-set`

## 项目图片文件名

- `campus-nature-education`
- `community-carbon-action`
- `public-benefit-cobrand-plan`

## 推荐

- 优先使用 `jpg` 或 `webp`
- 商品图建议比例：`4:5` 或 `1:1`
- 项目/首页横图建议比例：`16:10` 或 `3:2`
- 图片建议宽度至少 `1200px`

## 替换方式

直接把同名文件替换为：

- `hero-cover.jpg`
- `carbon-trace-canvas-bag.jpg`
- `community-carbon-action.jpg`

然后把 `lib/real-photos.ts` 里的扩展名从 `.svg` 改成对应 `.jpg` / `.webp` 即可。
