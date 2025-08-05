import { GoogleGenAI } from "@google/genai";
import { SignalType } from "../types";

const getSystemInstruction = (signalType: SignalType): string => {
    switch (signalType) {
        case SignalType.AUDIO:
            return "You are a signal processing expert specializing in audio engineering. Your explanations should be technical, concise, and focus on high-accuracy methods.";
        case SignalType.IMAGE:
            return "You are a signal processing expert specializing in computational imaging. Your explanations should be technical, concise, and focus on high-accuracy methods.";
        case SignalType.COMMUNICATION:
            return "You are a signal processing expert specializing in digital communication systems. Your explanations should be technical, concise, and focus on high-accuracy methods.";
        default:
            return "You are a signal processing expert.";
    }
};

const getPrompt = (signalType: SignalType, isRealtime: boolean): string => {
    const modeContext = isRealtime 
        ? "The process was optimized for low-latency (<100ms) using a quantized TFLite model." 
        : "The process was performed in high-quality batch mode, prioritizing accuracy over speed.";

    switch (signalType) {
        case SignalType.AUDIO:
            return `
An audio file (WAV/MP3) has been optimized. Describe the high-accuracy AI process applied. ${modeContext}

1.  **Denoising & Enhancement:** Explain the use of an ensemble model, combining RNNoise for real-time speech denoising with a Transformer-based model for broader noise type generalization. Mention it was trained on a diverse dataset including synthetic and real-world noise.
2.  **Reconstruction & Clarity:** Detail how an autoencoder reconstructs the signal, followed by a post-processing step using spectral masking to remove residual artifacts and improve clarity.
3.  **Frequency Optimization:** Mention the use of FFT analysis to guide the model's attention to critical frequency bands for speech intelligibility.
4.  **Outcome:** Summarize the significant improvements in perceived quality and the measured increase in Signal-to-Noise Ratio (SNR).
            `;
        case SignalType.IMAGE:
            return `
An image file (PNG/JPG) has been enhanced. Describe the high-accuracy AI process applied. ${modeContext}

1.  **High-Fidelity Denoising:** Explain the use of an ensemble of a U-Net and a DnCNN, where each model targets different noise patterns. The results are merged using weighted averaging based on confidence scores. Mention data augmentation (blur, noise, occlusions) was used in training for better generalization.
2.  **Feature Extraction & Reconstruction:** Detail how attention mechanisms in the network's deeper layers allow for finer feature extraction. A generative adversarial network (GAN) component helps reconstruct realistic textures.
3.  **Post-Processing:** Mention the application of a light sharpening filter and histogram equalization to the denoised output to restore crispness and dynamic range.
4.  **Outcome:** Summarize the substantial improvements in visual fidelity, evidenced by higher Peak Signal-to-Noise Ratio (PSNR) and Structural Similarity Index (SSIM).
            `;
        case SignalType.COMMUNICATION:
            return `
A raw communication signal file (I/Q data) has been optimized. Describe the high-accuracy AI process applied. ${modeContext}

1.  **Advanced Noise Filtering:** Explain how a deep transformer model with self-calibration modules identifies and filters complex, non-Gaussian noise. The model was trained on signals with various channel impairments (fading, multipath).
2.  **Distortion Correction:** Detail how a variational autoencoder reconstructs the ideal signal constellation, correcting for phase noise and I/Q imbalance.
3.  **Adaptive Equalization:** Mention that the model performs adaptive equalization in the frequency domain, dynamically compensating for channel distortion without needing a known pilot signal.
4.  **Outcome:** Summarize the expected improvement in signal integrity, leading to a much higher Signal-to-Noise Ratio (SNR) and a drastically lower Bit Error Rate (BER) post-demodulation.
            `;
        default:
            return "Describe the general signal processing pipeline.";
    }
};

export const getProcessingAnalysis = async (signalType: SignalType, isRealtime: boolean): Promise<string> => {
    if (!process.env.API_KEY) {
        return "API Key not configured. AI analysis is unavailable. This is a placeholder description of a standard signal processing pipeline: The input signal is first preprocessed, then fed into an AI model for enhancement, and finally post-processed to generate the clean output.";
    }
    const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: getPrompt(signalType, isRealtime),
            config: {
                systemInstruction: getSystemInstruction(signalType),
                temperature: 0.5,
                topP: 0.95,
            },
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        return "An error occurred while fetching the AI analysis. The model may be offline or the request could not be completed.";
    }
};
