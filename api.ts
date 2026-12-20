//% block="Fancy Text"
//% color="#bf42f5"
//$ icon="\uf031"
namespace fancyText {
    //% blockIdentity="fancyText.__speedPicker"
    export enum TextSpeed {
        //% block="very slow"
        //% blockIdentity="fancyText.__speedPicker"
        VerySlow = 4,

        //% block="slow"
        //% blockIdentity="fancyText.__speedPicker"
        Slow = 8,

        //% block="normal"
        //% blockIdentity="fancyText.__speedPicker"
        Normal = 12,

        //% block="fast"
        //% blockIdentity="fancyText.__speedPicker"
        Fast = 16,

        //% block="very fast"
        //% blockIdentity="fancyText.__speedPicker"
        VeryFast = 20
    }

    //% blockIdentity="fancyText.__textFlagPicker"
    export enum Flag {
        //% block="change height while animating"
        //% blockIdentity="fancyText.__textFlagPicker"
        ChangeHeightWhileAnimating = 1 << 0,

        //% block="change width while animating"
        //% blockIdentity="fancyText.__textFlagPicker"
        ChangeWidthWhileAnimating = 1 << 1,

        //% block="always occupy max width"
        //% blockIdentity="fancyText.__textFlagPicker"
        AlwaysOccupyMaxWidth = 1 << 2
    }

    export enum AnimationPlayMode {
        //% block="until done"
        UntilDone,
        //% block="in background"
        InBackground
    }

    /**
     * Creates a color for use with two-tone fonts. For non two-tone fonts,
     * only the first color will be used.
     *
     * @param foreground The first color to use with the font
     * @param background The second color to use with the font
     * @returns A number containing both colors
     */
    //% blockId=fancy_text_two_tone_color
    //% block="two-tone color $foreground $background"
    //% foreground.shadow=colorindexpicker
    //% foreground.defl=1
    //% background.shadow=colorindexpicker
    //% background.defl=15
    //% group=Create
    //% weight=64
    //% help=github:arcade-fancy-text/docs/two-tone-color
    export function twoToneColor(foreground: number, background: number) {
        return (foreground & 0xf) | ((background & 0xf) << 4)
    }

    /**
     * Draws some text to an image or the screen.
     *
     * @param text The text for the sprite to display
     * @param target The image to draw the text to
     * @param left The x value to draw the text at
     * @param top The y value to draw the text at
     * @param maxWidth The maximum width of the text. If the text is wider, it will be broken into multiple lines
     * @param color The color of the text
     * @param font The font to use when drawing the text
     */
    //% blockId=fancy_text_draw
    //% block="draw $text to $target at x $left y $top||with max width $maxWidth color $color font $font"
    //% text.defl="abc"
    //% target.shadow=fancy_text_get_screen
    //% maxWidth.defl=0
    //% maxWidth.min=0
    //% color.shadow=colorindexpicker
    //% font.shadow=fancy_text__fontPicker
    //% inlineInputMode=inline
    //% group=Draw
    //% weight=100
    //% help=github:arcade-fancy-text/docs/create
    export function draw(text: string, target: Image, left: number, top: number, maxWidth?: number, color?: number, font?: BaseFont): void {
        font = font || getDefaultFont(text);
        color = color === undefined ? 1 : color;
        maxWidth = maxWidth || 0xffffffff;

        const spans = getSpans(text);
        const lines = getLines(text, spans, maxWidth, font);

        drawFontText(left, top, text, lines, color, font, text.length, target);
    }

    /**
     * Returns a reference to the screen image. Note that drawing to this image will
     * have no effect unless done at the correct step in the game's render loop.
     *
     * @returns The screen image
     */
    //% blockId=fancy_text_get_screen
    //% block="screen"
    //% blockHidden=1
    export function getScreen(): Image {
        return screen;
    }

    /**
     * A Font that can be used with TextSprites
     */
    //% shim=TD_ID
    //% blockId=fancy_text__fontPicker
    //% block="$font"
    //% group=Create
    //% weight=5
    //% help=github:arcade-fancy-text/docs/font
    export function __fontPicker(font: BaseFont): BaseFont {
        return font;
    }

    /**
     * A TextSpeed that can control how fast a TextSprite is animated. This returns
     * a speed in characters per second.
     */
    //% shim=TD_ID
    //% blockId=fancy_text__speedPicker
    //% block="$speed"
    //% group=Animate
    //% weight=0
    //% help=github:arcade-fancy-text/docs/text-speed
    export function __speedPicker(speed: TextSpeed): number {
        return speed;
    }

    /**
     * A Flag that can be set to on or off for a TextSprite. Flags let you customize
     * the way a TextSprite behaves.
     */
    //% shim=TD_ID
    //% blockId=fancy_text__textFlagPicker
    //% block="$flag"
    //% group=Create
    //% weight=0
    //% help=github:arcade-fancy-text/docs/flag
    export function __textFlagPicker(flag: Flag): number {
        return flag;
    }

    //% whenUsed
    //% block="default arcade"
    //% blockIdentity="fancyText.__fontPicker"
    //% fixedInstance
    export const defaultArcade: fancyText.BaseFont = new LegacyFont(image.font8);

    //% whenUsed
    //% block="unicode arcade"
    //% blockIdentity="fancyText.__fontPicker"
    //% fixedInstance
    export const unicodeArcade: fancyText.BaseFont = new LegacyFont(image.font12);

    //% whenUsed
    //% block="small arcade"
    //% blockIdentity="fancyText.__fontPicker"
    //% fixedInstance
    export const smallArcade: fancyText.BaseFont = new LegacyFont(image.font5);

    function assertTextSprite(sprite: Sprite) {
        if (!(sprite instanceof TextSprite)) {
            throw "Using TextSprite functions on a non TextSprite Sprite is not supported.";
        }
    }
}
