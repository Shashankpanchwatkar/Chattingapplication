import { useRef, useState } from "react";
import "./ProfileSetup.css";

function ProfileSetup({
                          username,
                          userId,
                          initialProfilePicture,
                          onContinue
                      }) {
    const fileInputRef = useRef(null);

    const [preview, setPreview] =
        useState(initialProfilePicture || null);

    const [imageFile, setImageFile] =
        useState(null);

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) {
            return;
        }

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file");
            return;
        }

        setImageFile(file);

        const imageUrl = URL.createObjectURL(file);

        setPreview(imageUrl);
    };

    const handleContinue = () => {
        onContinue({
            preview,
            imageFile
        });
    };

    return (
        <div className="profile-setup">
            <div className="profile-card">

                <div className="profile-header">
                    <h1>
                        Set up your profile
                    </h1>

                    <p>
                        Add a photo so people
                        can recognize you
                    </p>
                </div>

                <button
                    type="button"
                    className="profile-avatar-button"
                    onClick={handleAvatarClick}
                >
                    <div className="profile-avatar">
                        {preview ? (
                            <img
                                src={preview}
                                alt="Profile preview"
                            />
                        ) : (
                            <span>
                                {username
                                    ? username.charAt(0).toUpperCase()
                                    : "👤"}
                            </span>
                        )}
                    </div>

                    <div className="profile-avatar-overlay">
                        <span>+</span>
                    </div>
                </button>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    hidden
                />

                <p className="profile-photo-text">
                    {preview
                        ? "Tap your photo to change it"
                        : "Tap to add a profile photo"}
                </p>

                <div className="profile-user-info">

                    <span className="profile-label">
                        Username
                    </span>

                    <div className="profile-value">
                        {username}
                    </div>

                    <span className="profile-label">
                        Your User ID
                    </span>

                    <div className="profile-user-id">
                        <span>
                            {userId}
                        </span>
                    </div>

                </div>

                <button
                    type="button"
                    className="profile-continue-button"
                    onClick={handleContinue}
                >
                    Continue
                    <span>→</span>
                </button>

            </div>
        </div>
    );
}

export default ProfileSetup;